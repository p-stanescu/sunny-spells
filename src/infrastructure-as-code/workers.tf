locals {
  api_worker_name                         = split(".", trimprefix(var.api_worker_origin, "https://"))[0]
  api_worker_compatibility_date           = "2026-09-03"
  weather_cache_worker_compatibility_date = "2026-09-03"
  worker_bundle_directory                 = "${path.module}/../../dist-workers"

  # Run once daily at 07:00 UTC; this intentionally does not follow UK daylight saving time.
  weather_cache_cron_schedules = toset(["0 7 * * *"])

  api_worker_public_bindings = {
    FRONTEND_ORIGIN          = local.frontend_origin
    CLOUDFLARE_ACCOUNT_ID    = var.cloudflare_account_id
    WEATHER_DATA_BUCKET_NAME = cloudflare_r2_bucket.weather_data.name
  }
}

resource "cloudflare_workers_script" "api" {
  account_id         = var.cloudflare_account_id
  name               = local.api_worker_name
  content            = file("${local.worker_bundle_directory}/api-worker.mjs")
  module             = true
  compatibility_date = local.api_worker_compatibility_date

  dynamic "plain_text_binding" {
    for_each = local.api_worker_public_bindings
    content {
      name = plain_text_binding.key
      text = plain_text_binding.value
    }
  }

  secret_text_binding {
    name = "R2_ACCESS_KEY_ID"
    text = var.r2_access_key_id
  }

  secret_text_binding {
    name = "R2_SECRET_ACCESS_KEY"
    text = var.r2_secret_access_key
  }

  lifecycle {
    precondition {
      condition     = local.api_worker_name != var.weather_cache_worker_name
      error_message = "The two Workers must have different names."
    }
  }
}

resource "cloudflare_workers_script" "weather_cache" {
  account_id         = var.cloudflare_account_id
  name               = var.weather_cache_worker_name
  content            = file("${local.worker_bundle_directory}/weather-data-cache-worker.mjs")
  module             = true
  compatibility_date = local.weather_cache_worker_compatibility_date

  r2_bucket_binding {
    name        = "WEATHER_DATA_BUCKET"
    bucket_name = cloudflare_r2_bucket.weather_data.name
  }
}

resource "cloudflare_workers_cron_trigger" "weather_cache" {
  account_id  = var.cloudflare_account_id
  script_name = cloudflare_workers_script.weather_cache.name
  schedules   = local.weather_cache_cron_schedules
  depends_on  = [restful_resource.worker_subdomain]
}

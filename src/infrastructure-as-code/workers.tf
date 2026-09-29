locals {
  api_worker_name               = "sunny-spells-api"
  api_worker_origin             = "https://${local.api_worker_name}.${var.workers_dev_subdomain}.workers.dev"
  api_worker_base_url           = "${local.api_worker_origin}/sunny-spells"
  api_worker_compatibility_date = "2026-09-03"
  api_worker_public_bindings = {
    FRONTEND_ORIGIN          = local.frontend_origin
    CLOUDFLARE_ACCOUNT_ID    = var.cloudflare_account_id
    WEATHER_DATA_BUCKET_NAME = cloudflare_r2_bucket.weather_data.name
  }

  weather_cache_worker_name               = "sunny-spells-weather-cache"
  weather_cache_worker_compatibility_date = "2026-09-03"

  worker_bundle_directory = "${path.module}/../../dist-workers"

  # Run once daily at 07:00 UTC; this intentionally does not follow UK daylight saving time.
  weather_cache_cron_schedules = toset(["0 7 * * *"])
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

}

resource "cloudflare_workers_script" "weather_cache" {
  account_id         = var.cloudflare_account_id
  name               = local.weather_cache_worker_name
  content            = file("${local.worker_bundle_directory}/weather-data-cache-worker.mjs")
  module             = true
  compatibility_date = local.weather_cache_worker_compatibility_date

  r2_bucket_binding {
    name        = "WEATHER_DATA_BUCKET"
    bucket_name = cloudflare_r2_bucket.weather_data.name
  }
}

resource "restful_resource" "worker_subdomain" {
  for_each = {
    api = {
      name    = cloudflare_workers_script.api.name
      enabled = true
    }
    weather_cache = {
      name    = cloudflare_workers_script.weather_cache.name
      enabled = false
    }
  }

  path            = "/accounts/${var.cloudflare_account_id}/workers/scripts/${each.value.name}/subdomain"
  create_method   = "POST"
  update_method   = "POST"
  create_selector = "result"
  read_selector   = "result"
  body = {
    enabled          = each.value.enabled
    previews_enabled = false
  }
}

resource "cloudflare_workers_cron_trigger" "weather_cache" {
  account_id  = var.cloudflare_account_id
  script_name = cloudflare_workers_script.weather_cache.name
  schedules   = local.weather_cache_cron_schedules
  depends_on  = [restful_resource.worker_subdomain]
}

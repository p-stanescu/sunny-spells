locals {
  frontend_origin         = "https://${cloudflare_pages_project.frontend.subdomain}"
  api_base_url            = "${var.api_origin}/sunny-spells"
  api_worker_name         = split(".", trimprefix(var.api_origin, "https://"))[0]
  worker_bundle_directory = "${path.module}/../../dist-workers"
  # Run once daily at 07:00 UTC; this intentionally does not follow UK daylight saving time.
  weather_cache_cron_schedules = toset(["0 7 * * *"])

  api_public_bindings = {
    FRONTEND_ORIGIN          = local.frontend_origin
    CLOUDFLARE_ACCOUNT_ID    = var.cloudflare_account_id
    WEATHER_DATA_BUCKET_NAME = cloudflare_r2_bucket.weather_data.name
  }

  # Vite reads this at build time on the laptop before uploading dist/ to Pages.
  # A Pages runtime environment variable cannot change an already built bundle.
  frontend_build_environment = {
    VITE_API_BASE_URL = local.api_base_url
  }
}

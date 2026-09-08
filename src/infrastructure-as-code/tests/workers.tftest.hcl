mock_provider "cloudflare" {}
mock_provider "restful" {}

variables {
  cloudflare_account_id = "00000000000000000000000000000000"
  cloudflare_api_token  = "test-placeholder"
  r2_access_key_id      = "test-placeholder"
  r2_secret_access_key  = "test-placeholder"
  frontend_origin       = "https://test-frontend.pages.dev"
  api_origin            = "https://test-api.test-account.workers.dev"
}

run "worker_configuration" {
  command = plan

  assert {
    condition     = restful_resource.worker_subdomain["api"].body.enabled && !restful_resource.worker_subdomain["weather_cache"].body.enabled && !restful_resource.worker_subdomain["weather_cache"].body.previews_enabled && !restful_resource.worker_subdomain["api"].body.previews_enabled
    error_message = "Only the API may expose a workers.dev endpoint; previews must be disabled."
  }

  assert {
    condition     = cloudflare_workers_cron_trigger.weather_cache.schedules == toset(["0 6 * * *", "0 7 * * *"])
    error_message = "The UK schedule requires both GMT and BST candidate triggers."
  }

  assert {
    condition     = one(cloudflare_workers_script.weather_cache.r2_bucket_binding).bucket_name == cloudflare_r2_bucket.weather_data.name && one(cloudflare_workers_script.weather_cache.r2_bucket_binding).name == "WEATHER_DATA_BUCKET"
    error_message = "The scheduled Worker must use the managed bucket and expected binding."
  }

  assert {
    condition     = one(cloudflare_workers_script.weather_cache.plain_text_binding).text == "7"
    error_message = "The Worker must receive the same local hour used to derive its triggers."
  }

  assert {
    condition     = restful_resource.weather_data_cors.body.rules[0].allowed.origins == [var.frontend_origin] && restful_resource.weather_data_cors.body.rules[0].allowed.methods == ["GET"]
    error_message = "Bucket CORS must allow only GET from the configured frontend."
  }

  assert {
    condition     = cloudflare_workers_script.api.name == "test-api" && output.api_base_url == "${var.api_origin}/sunny-spells"
    error_message = "The deployed API name and frontend URL must agree."
  }
}

run "reject_ambiguous_hour" {
  command = plan
  variables {
    weather_cache_local_hour = 1
  }
  expect_failures = [var.weather_cache_local_hour]
}

run "reject_duplicate_worker_names" {
  command = plan
  variables {
    weather_cache_worker_name = "test-api"
  }
  expect_failures = [cloudflare_workers_script.api]
}

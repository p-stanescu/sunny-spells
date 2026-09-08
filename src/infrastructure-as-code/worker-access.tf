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

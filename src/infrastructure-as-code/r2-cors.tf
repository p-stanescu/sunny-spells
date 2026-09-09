resource "restful_resource" "weather_data_cors" {
  path            = "/accounts/${var.cloudflare_account_id}/r2/buckets/${cloudflare_r2_bucket.weather_data.name}/cors"
  create_method   = "PUT"
  update_method   = "PUT"
  create_selector = "result"
  read_selector   = "result"

  body = {
    rules = [{
      id = "frontend-read"
      allowed = {
        origins = [local.frontend_origin]
        methods = ["GET"]
      }
    }]
  }
}

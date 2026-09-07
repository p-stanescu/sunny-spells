resource "cloudflare_r2_bucket" "weather_data" {
  account_id = var.cloudflare_account_id
  name       = var.weather_data_bucket_name
  location   = "WEUR"
}

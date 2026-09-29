# Shared Cloudflare variables
variable "cloudflare_account_id" {
  description = "The Cloudflare account for the Sunny Spells infrastructure."
  type        = string
}

variable "cloudflare_api_token" {
  description = "Cloudflare deployment token"
  type        = string
  sensitive   = true
  nullable    = false
}

# Cloudflare Pages frontend project variables
variable "pages_project_name" {
  description = "Name of the Pages project for frontend uploads."
  type        = string
  nullable    = false

  default = "sunny-spells"
}

# R2 weather-data bucket variables
variable "weather_data_bucket_name" {
  description = "The name of the private R2 bucket containing generated weather data."
  type        = string

  default = "sunny-spells-weather-data"
}

variable "r2_access_key_id" {
  description = "R2 access key ID used by the API Worker to sign object downloads."
  type        = string
  sensitive   = true
  nullable    = false
}

variable "r2_secret_access_key" {
  description = "R2 secret access key paired with the download-signing access key ID."
  type        = string
  sensitive   = true
  nullable    = false
}

# API Worker variables
variable "api_worker_origin" {
  description = "Production API Worker origin, for example https://your-worker.your-account.workers.dev"
  type        = string
  nullable    = false
}

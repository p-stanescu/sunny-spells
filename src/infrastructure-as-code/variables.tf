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
  description = "Name of the Pages project for frontend uploads"
  type        = string
  nullable    = false
}

# R2 weather-data bucket variables
variable "weather_data_bucket_name" {
  description = "The name of the private R2 bucket containing generated weather data"
  type        = string

  default = "sunny-spells-weather-data"
}

variable "weather_data_cache_object_key" {
  description = "The R2 object key used to store and retrieve the weather data cache"
  type        = string
  nullable    = false
}

variable "r2_access_key_id" {
  description = "R2 access key ID used by the API Worker to sign URLs"
  type        = string
  sensitive   = true
  nullable    = false
}

variable "r2_secret_access_key" {
  description = "R2 secret access key"
  type        = string
  sensitive   = true
  nullable    = false
}

# Cloudflare Worker variables
variable "api_base_path" {
  description = "The URL path prefix for the API Worker"
  type        = string
  nullable    = false
}

variable "sunny_spells_api_worker_name" {
  description = "Name of the public API Worker"
  type        = string
  nullable    = false
}

variable "sunny_spells_weather_cache_worker_name" {
  description = "Name of the scheduled weather-cache Worker"
  type        = string
  nullable    = false
}

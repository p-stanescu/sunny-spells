# Applying this output writes the initial state without creating cloud resources.
output "project_name" {
  description = "The application managed by this Terraform state."
  value       = "sunny-spells"
}

output "weather_data_bucket_name" {
  description = "The R2 bucket used by the weather-data workers."
  value       = cloudflare_r2_bucket.weather_data.name
}

output "frontend_origin" {
  description = "Production frontend origin."
  value       = local.frontend_origin
}

output "frontend_deployment" {
  description = "Public settings for building and uploading the frontend."
  value = {
    account_id        = var.cloudflare_account_id
    project_name      = cloudflare_pages_project.frontend.name
    production_branch = cloudflare_pages_project.frontend.production_branch
    frontend_origin   = local.frontend_origin
    api_base_url      = local.api_base_url
  }
}

output "api_public_bindings" {
  description = "Public API Worker settings."
  value       = local.api_public_bindings
}

output "frontend_build_environment" {
  description = "Public environment variables to set before building the frontend locally."
  value       = local.frontend_build_environment
}

output "api_base_url" {
  description = "API base URL for the frontend build."
  value       = local.api_base_url
}

output "weather_cache_cron_schedules" {
  description = "UTC triggers filtered by the Worker to the configured UK hour."
  value       = local.weather_cache_cron_schedules
}

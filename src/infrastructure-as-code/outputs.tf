# Applying this output writes the initial state without creating cloud resources.
output "project_name" {
  description = "The application managed by this Terraform state."
  value       = "sunny-spells"
}

output "weather_data_bucket_name" {
  description = "The R2 bucket used by the weather-data workers."
  value       = cloudflare_r2_bucket.weather_data.name
}

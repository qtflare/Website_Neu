source "https://rubygems.org"
ruby "3.2.3"

# Only used for local previews: bundle exec jekyll serve
# GitHub Pages builds the live site with its own, older Jekyll and Sass versions,
# so keep "@import" in the .scss files instead of the newer "@use".
gem "jekyll", "~> 4.3"

# Windows and JRuby do not include time zone data
install_if -> { RUBY_PLATFORM =~ %r!mingw|mswin|java! } do
  gem "tzinfo", "~> 1.2"
  gem "tzinfo-data"
end

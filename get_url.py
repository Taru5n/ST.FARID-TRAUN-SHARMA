import urllib.request
url = "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFMpkvi6bP35MxjYOh8-6vDeZZGMuYY24NojqL9WoqQNzRx7EeXdPzp8EmK1Be_KGD9gO4NuR1dj1WNcHWg4M3rWuHkxBFByvhDD1HUSm57QtY4OkSo1A7sCXuuVEWpQscCavNeug=="
req = urllib.request.Request(url, method="HEAD")
try:
    response = urllib.request.urlopen(req)
    print(response.url)
except Exception as e:
    print(e.url if hasattr(e, 'url') else e)

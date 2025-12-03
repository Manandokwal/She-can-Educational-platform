import requests
import json

url = "https://prodaus.api.airia.ai/v2/PipelineExecution/03a7c176-cadb-455d-906a-22bf897d0b86"

payload = json.dumps({
  "userInput": "Hello, how are you?",
  "asyncOutput": False
})
headers = {
  "X-API-KEY": "ak-ODkwNDIyMjEzfDE3NjQ3NTIwMTM5OTd8dGktUkZOVklFUmxka2hoWTJzZ1ZHVnVZVzUwSURFM3wxfDQ1NzM1NDU4NyAg",
  "Content-Type": "application/json"
}

response = requests.request("POST", url, headers=headers, data=payload)

print("Status Code:", response.status_code)
print("Response:", response.text)

import os
from litellm import completion

# Load keys from environment (set in PowerShell or Windows Environment Variables)
anthropic_key = os.getenv("ANTHROPIC_AUTH_TOKEN")
openrouter_key = os.getenv("OPENROUTER_KEY")

try:
    # Primary: Claude Code via OpenRouter
    response = completion(
        model="claude-code-openrouter",
        messages=[{"role": "user", "content": "Write a Python function for Fibonacci"}]
    )
    print("Response from OpenRouter Claude:")
    print(response['choices'][0]['message']['content'])

except Exception as e:
    print("OpenRouter failed, trying Anthropic direct...")
    # Secondary: Claude Code via Anthropic direct
    response = completion(
        model="claude-code-anthropic",
        messages=[{"role": "user", "content": "Write a Python function for Fibonacci"}]
    )
    print("Response from Anthropic Claude:")
    print(response['choices'][0]['message']['content'])

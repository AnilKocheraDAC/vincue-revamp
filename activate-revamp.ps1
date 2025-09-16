# Activate revamp conda environment
Write-Host "Activating revamp conda environment..." -ForegroundColor Green

# Set environment variables
$env:CONDA_DEFAULT_ENV = "revamp"
$env:CONDA_PREFIX = "C:\Users\anilkochera\anaconda3\envs\revamp"
$env:PATH = "C:\Users\anilkochera\anaconda3\envs\revamp;C:\Users\anilkochera\anaconda3\envs\revamp\Scripts;$env:PATH"

# Update prompt to show environment name
function prompt {
    "(revamp) PS $($executionContext.SessionState.Path.CurrentLocation)$('>' * ($nestedPromptLevel + 1)) "
}

Write-Host "revamp environment activated successfully!" -ForegroundColor Green
Write-Host "Python version:" -ForegroundColor Yellow
& "C:\Users\anilkochera\anaconda3\envs\revamp\python.exe" --version 
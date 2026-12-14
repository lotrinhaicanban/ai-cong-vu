$ErrorActionPreference='Stop'
Push-Location $PSScriptRoot
try {
    python -c "import openai,tiktoken,jsonschema,yaml"
    if($LASTEXITCODE){throw 'Install requirements first'}
    $file=python cli.py export-report
    if($LASTEXITCODE){throw 'Check pinned files'}
    Invoke-Item -LiteralPath ($file|ConvertFrom-Json)
}finally{Pop-Location}

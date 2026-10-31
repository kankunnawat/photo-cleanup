#!/bin/zsh
set -euo pipefail
udid=${1:?pass simulator UDID}
derived=${2:?pass derived data directory}
mkdir -p marketing/assets/captures
if [[ ${3:-P1} == P5 ]]; then
    xcrun simctl terminate "$udid" com.example.PhotoCleanup || true
    node - "$udid" <<'JS'
const {spawn}=require('node:child_process');
const recorder=spawn('xcrun',['simctl','io',process.argv[2],'recordVideo','--codec=h264','marketing/assets/captures/P5-raw.mp4'],{stdio:'inherit'});
setTimeout(()=>spawn('xcrun',['simctl','launch',process.argv[2],'com.example.PhotoCleanup','-iCloudNoticeDismissed','NO'],{stdio:'inherit'}),1000);
const timer=setTimeout(()=>recorder.kill('SIGINT'),20000);
recorder.on('exit',code=>{clearTimeout(timer);process.exitCode=code===0?0:1;});
JS
    exit
fi
xcrun simctl io "$udid" recordVideo --codec=h264 marketing/assets/captures/${3:-P1}-raw.mp4 &
recorder=$!
trap 'kill -INT "$recorder" 2>/dev/null || true' EXIT
xcodebuild test-without-building -project PhotoCleanup.xcodeproj -scheme PhotoCleanup -destination "platform=iOS Simulator,id=$udid" -derivedDataPath "$derived" -parallel-testing-enabled NO -only-testing:PhotoCleanupUITests/MarketingCaptureUITests/testCapture${3:-P1} CODE_SIGNING_ALLOWED=NO
kill -INT "$recorder"
wait "$recorder" || true
trap - EXIT

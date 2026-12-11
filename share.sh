#!/bin/zsh
# 玄机阁 · 分享服务：局域网 + 公网隧道
cd "$(dirname "$0")"
lsof -ti tcp:4174 | xargs kill 2>/dev/null
nohup python3 -m http.server 4174 --bind 0.0.0.0 > /tmp/xjg.log 2>&1 &
echo "局域网: http://$(ipconfig getifaddr en0):4174"
rm -f /tmp/lrun.log
nohup ssh -o StrictHostKeyChecking=accept-new -o ServerAliveInterval=30 -R 80:localhost:4174 nokey@localhost.run > /tmp/lrun.log 2>&1 &
for i in {1..25}; do u=$(grep -oE 'https://[a-z0-9]+\.app\.lhr\.life' /tmp/lrun.log | head -1); [ -n "$u" ] && break; sleep 1; done
echo "公网: $u"

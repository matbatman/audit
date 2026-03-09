rm -rf /

tail -f /var/log/app.log

npm install

chmod -R 777 /var/www

cp -r test-results /reports

cat huge.log

netstat -tulpn | grep 3000
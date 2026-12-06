/*************************************
@Zoo
Trace解锁Ultra永久订阅,开脚本进软件恢复购买
日期:2026.12.06
说明:Ultra订阅商品ID未公开记录,按原版命名规则推断为 com.morpholio.trace.ultra1yr
     若恢复购买后未解锁,把脚本里所有 ultra1yr 改成 App 实际的商品ID即可
[rewrite_local]
^https?:\/\/www\.mymorpholio\.com\/api\/index\.php\/rest_iap\/receipt url script-response-body https://raw.githubusercontent.com/Crazy-Z7/Script/main/Trace.js
hostname = www.mymorpholio.com
**************************************/
var obj = JSON.parse($response.body);

    obj = {
   "environment" : "Production",
   "receipt" : {
     "receipt_type" : "Production",
     "app_item_id" : 547274918,
     "receipt_creation_date" : "2026-12-06 09:35:41 Etc/GMT",
     "bundle_id" : "com.morpholioapps.trace",
     "original_purchase_date" : "2022-12-04 10:58:42 Etc/GMT",
     "in_app" : [
       {
         "quantity" : "1",
         "purchase_date_ms" : "1796722540000",
         "expires_date" : "2286-07-19 19:22:20 Etc/GMT",
         "expires_date_pst" : "2286-07-19 19:22:20 America/Los_Angeles",
         "is_in_intro_offer_period" : "false",
         "transaction_id" : "310001401446786",
         "is_trial_period" : "true",
         "original_transaction_id" : "310001401446786",
         "purchase_date" : "2026-12-06 09:35:40 Etc/GMT",
         "product_id" : "com.morpholio.trace.ultra1yr",
         "original_purchase_date_pst" : "2026-12-06 02:35:41 America/Los_Angeles",
         "in_app_ownership_type" : "PURCHASED",
         "original_purchase_date_ms" : "1796722541000",
         "web_order_line_item_id" : "310000652681191",
         "expires_date_ms" : "9989263340000",
         "purchase_date_pst" : "2026-12-06 02:35:40 America/Los_Angeles",
         "original_purchase_date" : "2026-12-06 09:35:41 Etc/GMT"
       }
     ],
     "adam_id" : 547274918,
     "receipt_creation_date_pst" : "2026-12-06 02:35:41 America/Los_Angeles",
     "request_date" : "2026-12-06 09:35:44 Etc/GMT",
     "request_date_pst" : "2026-12-06 02:35:44 America/Los_Angeles",
     "version_external_identifier" : 855814653,
     "request_date_ms" : "1796722544470",
     "original_purchase_date_pst" : "2022-12-04 02:58:42 America/Los_Angeles",
     "application_version" : "7.0.0",
     "original_purchase_date_ms" : "1670151522000",
     "original_application_version" : "5.42.5",
     "receipt_creation_date_ms" : "1796722541000",
     "download_id" : 501976850657217813
   },
   "pending_renewal_info" : [
     {
       "product_id" : "com.morpholio.trace.ultra1yr",
       "original_transaction_id" : "310001401446786",
       "auto_renew_product_id" : "com.morpholio.trace.ultra1yr",
       "auto_renew_status" : "0"
     }
   ],
   "status" : 0,
   "latest_receipt_info" : [
     {
       "quantity" : "1",
       "purchase_date_ms" : "1796722540000",
       "expires_date" : "2286-07-19 19:22:20 Etc/GMT",
       "expires_date_pst" : "2286-07-19 19:22:20 America/Los_Angeles",
       "is_in_intro_offer_period" : "false",
       "transaction_id" : "310001401446786",
       "is_trial_period" : "true",
       "original_transaction_id" : "310001401446786",
       "purchase_date" : "2026-12-06 09:35:40 Etc/GMT",
       "product_id" : "com.morpholio.trace.ultra1yr",
       "original_purchase_date_pst" : "2026-12-06 02:35:41 America/Los_Angeles",
       "in_app_ownership_type" : "PURCHASED",
       "subscription_group_identifier" : "20279554",
       "original_purchase_date_ms" : "1796722541000",
       "web_order_line_item_id" : "310000652681191",
       "expires_date_ms" : "9989263340000",
       "purchase_date_pst" : "2026-12-06 02:35:40 America/Los_Angeles",
       "original_purchase_date" : "2026-12-06 09:35:41 Etc/GMT"
     }
   ],
   "latest_receipt" : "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"
 }

$done({body : JSON.stringify(obj)});
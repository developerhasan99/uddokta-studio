**Analytics** shows your sales, deliveries, profit and returns. Every figure is compared with the same length of time just before.

## Choose a period
At the top: the last 7, 30 or 90 days, 1 year, or **Choose dates** (up to a year). Every figure counts orders by the day they were placed (Bangladesh time) and compares with the same number of days before.

If you also sell at the POS counter, switch between **All**, **Online** and **POS**. Counter sales are delivered at once, so look at Online alone to judge your deliveries.

## The five main figures
- **Sales**: goods on every order not cancelled, after discounts. Delivery charges left out.
- **Orders**: every order that came in, cancelled ones too.
- **Delivered sales**: what actually arrived. The latest orders are still on the way, so the end of the chart looks lower; the amount still on the way is written under the figure.
- **Profit**: delivered sales minus what the goods cost you. Only owners and admins see it.
- **Return rate**: of the orders that finished (delivered or returned), the share that came back. Green when it falls.

Click any figure to show it on the chart: this period solid, the period before dashed.

> For profit to be right, give every product a **Buying price**. If items sold without one, the page warns you.

## What else it shows
- **Order journey**: how many were confirmed, sent, delivered; how many cancelled or returned, and how long each step usually takes.
- **Customers**: first-time and returning buyers.
- **Top products**: delivered sales, units, profit and returns. **All products** opens the full list.
- **From visit to order**: how many people came to your store, how many began an order and how many placed one. See **Visits and order rate** below.
- **Landing pages**: orders, delivered sales, profit and returns of each page.
- **Ad campaigns**: orders, delivered sales and profit from each campaign. See **Which ad brought the order** below.
- **Where orders are lost**: products and pages whose orders were cancelled or came back, with the reason given most.
- **Discounts and offers**: what each took off, and the sales and profit left after it.
- **Couriers**: parcels, returns and average days to deliver for each courier.
- **Where orders come from**: landing page, website, Messenger… and each one's returns. Click one to see its orders.
- **Where orders go**: by delivery area. If one area returns a lot, consider asking for the delivery charge in advance.
- **Advance or full cash on delivery**: whether buyers who paid something first return less.
- **Districts**: from the district buyers chose on the order form.
- **Why orders are cancelled or returned**: the reasons your team chose on the order page. See [Order steps](/en/tutorials/order-steps/).
- **Do slow answers lose orders?**: how many orders were cancelled when you answered within an hour, and when you answered late.
- **When orders come in**: by weekday and hour. Useful for timing ads and calls.

A report shows only when it has something to show. With fewer than 10 finished orders you see the count (1 of 3) instead of a percent.

**Home** also has a short summary of the last 14 days.

## Visits and order rate
Each landing page and product page shows its visits, how many began an order (or added the product to the cart), and the **order rate**: orders out of visits.

- Many visits, few begin an order: look again at the price, pictures and offer.
- Many begin, few finish: look at the delivery charge and at how much the form asks.

Someone who comes back on the same day counts as one visit; on another day, as a new one. Counting began on the day this was released, so earlier days are not there. Your own visits to the live store count too; previews do not.

## Every product, and how long stock lasts
On **Top products** press **All products**. See the list by product, option or collection, and sort it:
- **Slow sellers in stock**: products sitting in stock that sell little or nothing. Good ones for a discount.
- **Stock running out first**: how many days the stock lasts at the pace of the chosen days. Reorder these first.

## Download a report
Every report has a download icon at its top right. Choose the columns and download a CSV file that opens in Excel or Google Sheets.

## Which ad brought the order
Add a short text to your ad's link and each order remembers which campaign brought it.

1. Open Settings › Tracking and copy the Facebook text under **Which ad brought the order**.
2. In Ads Manager, open the ad and find **URL parameters** under **Tracking**. Paste it there and publish.
3. For TikTok, copy the TikTok text and add it to the end of the ad's link after a `?`.

Facebook and TikTok fill in the campaign and ad names themselves. Orders placed within 7 days of opening the ad on the same phone and browser count for that campaign.

> What you spent on the ad is not included, so compare the profit here with the spend in Ads Manager.

## Ad pixels: Meta (Facebook)
If you advertise on Facebook or TikTok, add your pixel. Ads Manager then knows which ad brought each order, and shows your ads to the right people.

1. In Meta Events Manager, open your pixel (dataset) and copy its 15 or 16 digit ID.
2. Open Settings › Tracking and paste it in **Meta (Facebook) pixel ID**.
3. **Save**.

## TikTok pixel
Copy the pixel ID from Events in TikTok Ads Manager and paste it in **TikTok pixel ID**.

## What is sent
- **PageView**: when your store or a landing page opens.
- **Purchase** (PlaceAnOrder on TikTok): on the thank-you page, with the order total.

These run on your store and every landing page by themselves; no code to add.

## Test it
1. Open a landing page in Chrome with the Meta Pixel Helper extension: PageView shows.
2. Place a test order: Purchase shows on the thank-you page. Cancel the order afterwards.

> Pixels do not run in the dashboard's store preview or the editor, so your own visits never count in your ad figures.

Server-side events (Conversions API) are coming later; browser pixels work now.

Settings › Couriers has three ways to send parcels, and you can use them together: **Steadfast** and **Pathao**, where one click on an order books the parcel, and **Self delivery**, for your own riders or a courier you book by hand.

## Steadfast: connect your account
With Steadfast connected, the buyer's name, number, address and the amount to collect go across by themselves, and the tracking code is saved on the order.

1. In the Steadfast merchant panel, open the API section and copy the **API key** and **Secret key**.
2. Paste them in Settings › Couriers.
3. Press **Connect**. We check the keys with Steadfast; when they work, your balance shows.

> The keys are kept encrypted and never shown again. To change them, **Replace keys**; to stop, **Disconnect**. Only owners and admins can connect; staff can still send parcels.

## Pathao: connect your account
1. In the Pathao merchant panel, open **Developers API** and copy the **Client ID** and **Client Secret**.
2. In Settings › Couriers, press **Connect** beside Pathao and paste them, with the email and password you sign in to Pathao with.
3. Press **Connect**, then check the **Pickup store**: Pathao collects your parcels from that address.

> Pathao charges by weight. We send the weight you typed on your products; without one, the parcel goes as half a kilogram. The most Pathao takes is 10 kg.

## Book a parcel
1. Bring the order to **Confirmed** or **Packed**.
2. On the order page, press **Send with Steadfast** or **Send with Pathao**.
3. Once booked, the order moves to **With courier** and shows the **Tracking code**. Pressing twice still books one parcel.

## Check its status
**Refresh status** fetches the latest from the courier. When the parcel arrives the order becomes **Delivered** by itself; when it comes back, **Returned**, and stock is put right.

With Pathao, a parcel on its way back stays **With courier** until it reaches you. After a partial delivery, mark the order yourself, since only you know what came back.

## If something goes wrong
- "The courier did not accept this login": check it against the panel.
- "The courier refused the parcel": check the name, address and number, then try again.
- "Could not reach the courier": try again shortly.
- "Pathao did not answer, but the parcel may be booked": look in your Pathao panel before sending again, or it may be booked twice.
- "Pathao needs an address of 10 to 220 characters": complete the buyer's address on the order.

One-click booking with Steadfast or Pathao is not in every plan; self delivery is.

## Your own riders (self delivery)
If your own riders deliver inside Dhaka, or you book another courier by hand, turn on **Self delivery**. Orders move the same way, just without booking or tracking.

**Turn it on**
1. Open Settings › Couriers.
2. Under **Self delivery**, press **Turn on** (owners and admins).

**Send an order**
1. Bring the order to **Confirmed** or **Packed**.
2. Press **Deliver yourself**. The order moves to **With courier**.
3. When the rider hands it over, **Mark delivered**; if the buyer refuses it, **Mark returned**. Returned stock comes back by itself.

> Before handing over, press **Copy name, number and address** on the order and send it to the rider on WhatsApp, with the **Print**ed label.

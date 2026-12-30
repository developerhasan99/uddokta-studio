Let an AI app such as Claude or ChatGPT work in your store for you: ask "which orders from yesterday are still new?", "confirm these five", "set the red panjabi's stock to 20" or "write a description for this product", in Bangla or English. Your own software or sheet can do the same through the API.

## Connect Claude or ChatGPT
1. In the AI app, add a connector (Claude: **Settings › Connectors › Add custom connector**; ChatGPT: **Settings › Apps & Connectors › Create**). Name it `Uddokta` and give the address `https://admin.uddokta.co/api/mcp`.
2. Press **Connect**. Uddokta opens: sign in, tick the stores the app may work on, and choose **Read only** or **Read and change**.
3. Back in the chat, ask. If it works on several stores, say which one ("switch to my second store").

What the AI can do: find orders, products, customers and collections, read a sales summary, change an order's status, note or tags, place an order, create products (always as drafts for you to check), change products and stock, and add a picture from a link. It never sees buying prices unless you could. Before it deletes something it must have your yes.

## See and stop what it did
- Settings › API keys lists **Connected AI apps**. **Disconnect** stops one at once.
- **AI activity** below it shows every change an AI app made or tried, kept for 90 days.

## API keys for your own software
1. In Settings › API keys press **New key**, give it a name, and choose **Read only** or **Read and write**.
2. Copy the key: it is shown only once. Keep it like a password.
3. The **API documentation** button explains every request, with examples.

> A key or connection works as the owner or admin who made it. If they leave the team, it stops.

The API and AI connection are on every paid plan, from Starter.

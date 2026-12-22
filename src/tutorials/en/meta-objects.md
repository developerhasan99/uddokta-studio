Meta objects let you make your own kinds of content (like fabric types) once and pick them on many products, and conditions and loops decide which parts show and when.

## Show only if, and repeat for each
Add element › Dynamic has **Condition** and **Loop**. Both are boxes; whatever you put inside follows their **Show** setting:
- **If it has a value** / **If it is empty**: the box shows only when the chosen meta field (or the product's compare price) is filled in, or only when it is not. Use the pair for "if / else".
- **For each value (loop)**: everything inside repeats once for each value of a list meta field, or for each product picture. Inside, set a text or picture to the source **Current loop item**.

## Meta objects (your own kinds of content)
A meta object is content you fill in once and pick in many places, like ingredients, fabrics or designers, each with its own fields.
1. Open Products › Meta objects and press **New meta object**. Give it a name ("Fabric") and its **Fields**: a name and a type (single-line text, rich text or image); each field holds one value. The first single-line text field (it starts as "Name") is each entry's name, which buyers see. Fields are fixed once the meta object has its first entry, so plan them before adding entries.
2. Open the meta object and press **Add entry** for each one ("Cotton", "Silk"), filling in its fields.
3. In Meta fields, make a field of type **Meta object**, choose that meta object, and **One entry** or **Several entries**.
4. On each product (or collection), pick its entries in the Meta fields card.
5. In the template, the **Meta field** block shows the picked entries as cards (name, then its fields). For your own layout, add a **Loop** box over that meta field: inside it, a text or picture's dynamic source offers **Current loop item** (the entry's name) and each of the entry's fields under "Loop entry".

Changing an entry changes it everywhere it is picked. Deleting an entry takes it off every product and collection. A meta object cannot be deleted while a meta field picks from it.

> An image used in a meta field or a meta object entry cannot be deleted from Media until nothing uses it. Deleting a meta field removes its values everywhere.

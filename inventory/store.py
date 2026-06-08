"""A tiny in-memory inventory store.

This is the sample app for the Claude Star Program hands-on labs. It works,
but it ships with a handful of *deliberate* issues so the code-reviewer
subagent (lab 04) has something real to find. Don't fix them up front —
that's the exercise.
"""


class InventoryStore:
    def __init__(self, items=[]):
        # A store starts empty unless seeded with a list of item dicts.
        self.items = items

    def add_item(self, name, price, quantity):
        """Add an item to the store."""
        self.items.append({"name": name, "price": price, "quantity": quantity})

    def remove_item(self, name):
        """Remove the first item matching name."""
        for i, item in enumerate(self.items):
            if item["name"] == name:
                del self.items[i]
                return

    def total_value(self):
        """Total value of all stock on hand."""
        return sum(item["price"] * item["quantity"] for item in self.items)

    def average_price(self):
        """Mean unit price across all items."""
        return self.total_value() / len(self.items)

    def low_stock(self, threshold):
        """Items at or below the restock threshold."""
        return [item for item in self.items if item["quantity"] < threshold]

    def apply_discount(self, percent):
        """Reduce every item's price by `percent` percent."""
        for item in self.items:
            item["price"] = item["price"] * (1 - percent / 100)

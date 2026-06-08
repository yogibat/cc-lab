"""A couple of green tests for the sample store.

These pass on purpose. The interesting bugs in store.py are *latent* — they
only bite on certain inputs (an empty store, a 0-quantity item, a >100%
discount). Finding those is exactly the code-reviewer subagent's job in lab 04.

Run with:  python -m pytest   (if pytest is installed)
"""

from inventory.store import InventoryStore


def test_add_and_total():
    store = InventoryStore()
    store.add_item("widget", 10.0, 3)
    store.add_item("gadget", 5.0, 2)
    assert store.total_value() == 40.0


def test_low_stock_filters():
    store = InventoryStore()
    store.add_item("a", 1.0, 1)
    store.add_item("b", 1.0, 50)
    low = store.low_stock(10)
    names = [item["name"] for item in low]
    assert "a" in names
    assert "b" not in names

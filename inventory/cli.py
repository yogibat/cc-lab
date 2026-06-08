"""A small command-line front end for the inventory store.

Run it from the repo root:

    python -m inventory.cli total
    python -m inventory.cli average
    python -m inventory.cli low-stock --threshold 10
"""

import argparse

from inventory.store import InventoryStore


def build_demo_store():
    """A few items to play with."""
    store = InventoryStore()
    store.add_item("widget", 9.99, 100)
    store.add_item("gadget", 19.99, 5)
    store.add_item("gizmo", 4.50, 0)
    return store


def main():
    parser = argparse.ArgumentParser(description="Tiny inventory CLI (lab sample app).")
    parser.add_argument("command", choices=["total", "average", "low-stock"])
    parser.add_argument("--threshold", type=int, default=5, help="low-stock cutoff")
    args = parser.parse_args()

    store = build_demo_store()

    if args.command == "total":
        print(f"Total value: {store.total_value():.2f}")
    elif args.command == "average":
        print(f"Average price: {store.average_price():.2f}")
    elif args.command == "low-stock":
        for item in store.low_stock(args.threshold):
            print(f"LOW: {item['name']} ({item['quantity']} left)")


if __name__ == "__main__":
    main()

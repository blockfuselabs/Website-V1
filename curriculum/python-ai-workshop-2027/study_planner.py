"""A small planning and review workflow for the workshop."""
import sys


def make_plan(goal):
    goal = goal.strip()
    if not goal:
        raise ValueError("Provide a learning goal.")
    return [f"Read about {goal}", "Build a small example", "Review the result"]


def review_plan(steps):
    return len(steps) >= 3 and all(isinstance(step, str) and step.strip() for step in steps)


def main():
    goal = " ".join(sys.argv[1:])
    try:
        steps = make_plan(goal)
    except ValueError as error:
        print(error)
        return 1
    if not review_plan(steps):
        print("The plan needs more detail.")
        return 1
    for index, step in enumerate(steps, 1):
        print(f"{index}. {step}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

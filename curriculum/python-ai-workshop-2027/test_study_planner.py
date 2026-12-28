import unittest
from study_planner import make_plan, review_plan


class PlannerTests(unittest.TestCase):
    def test_plan(self):
        self.assertTrue(review_plan(make_plan("Python")))

    def test_empty_goal(self):
        with self.assertRaises(ValueError):
            make_plan(" ")

    def test_incomplete_plan(self):
        self.assertFalse(review_plan(["Read", ""]))


if __name__ == "__main__":
    unittest.main()

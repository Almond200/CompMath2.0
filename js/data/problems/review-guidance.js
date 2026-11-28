// Post-attempt guidance. The practice card targets the first useful move on this problem.
window.MATH_REVIEW_GUIDANCE = {
  "2019-amc-8-1": {
    insight: "Buy as many whole sandwiches as the budget allows, then use the leftover money for drinks.",
    practiceCard: "floor-basics",
    check: "Count both kinds of items, then check that one more sandwich would exceed the budget."
  },
  "2019-amc-8-20": {
    insight: "The expression inside the outer square can have either sign, and each resulting positive square has two roots.",
    practiceCard: "absolute-value-rules",
    check: "List the distinct roots from both branches and substitute them into the original equation."
  },
  "2017-amc-10a-16": {
    insight: "At any return time, the horses at the start are exactly those whose lap times divide that time.",
    practiceCard: "lcm-common-multiples",
    check: "Check the smaller times for minimality, then report the digit sum of the first qualifying time."
  },
  "2017-amc-10a-19": {
    insight: "Seat Alice first, since her allowed neighbors determine whether the end seats and interior seats need different counts.",
    practiceCard: "casework-method",
    check: "Check each case against all three forbidden adjacencies and count swaps of distinct people."
  },
  "2018-pumac-division-b-geometry-2": {
    insight: "A slice through the cone’s axis reveals a right triangle joining the sphere center, the base center and the base rim.",
    practiceCard: "pythagorean-theorem",
    check: "Use the height condition to choose between the two possible base planes before computing the cone volume."
  },
  "2018-amc-10b-16": {
    insight: "A cube differs from its base by the product of three consecutive integers, so replacing every cube by its base preserves the sum modulo six.",
    practiceCard: "consecutive-product-factorial",
    check: "Write out the first two powers of 2 modulo 6 and check which residue belongs to an even exponent."
  },
  "2018-pumac-division-b-number-theory-2": {
    insight: "The first power alternates in sign modulo 13, so look for the exponents where the second power cancels it.",
    practiceCard: "cycle-hunting",
    check: "Test the parity and the power cycle together, then check both endpoints of the resulting progression."
  },
  "2018-amc-10b-17": {
    insight: "The equal octagon sides and equal bottom setbacks force all four corner right triangles to have matching legs.",
    practiceCard: "pythagorean-theorem",
    check: "Check that the positive root fits inside the rectangle and that the sum of the requested coefficients includes the negative constant.",
    practiceChoices: [
      ["pythagorean-theorem", "Setting up a right triangle"],
      ["triangle-congruence", "Proving that the corner lengths match"]
    ]
  },
  "2007-aime-i-9": {
    insight: "The two tangency points divide the hypotenuse into two exterior-angle tangent lengths and a middle segment equal to one circle diameter.",
    practiceCard: "tangent-facts",
    check: "Check that the three lengths add to the hypotenuse and that the final answer uses the reduced radius fraction."
  },
  "2007-aime-i-14": {
    insight: "Writing the same symmetric expression for neighboring pairs reveals a constant and turns the product recurrence into a linear one.",
    practiceCard: "invariants-coloring",
    check: "Bound the correction to the integer strictly between zero and one before taking the floor."
  }
};

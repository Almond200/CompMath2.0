// Post-attempt guidance. The practice card targets the first useful move on this problem.
window.MATH_REVIEW_GUIDANCE = {
  "2019-amc-8-1": {
    insight: "Buy as many whole sandwiches as the budget allows, then use the leftover money for drinks.",
    practiceCard: "floor-basics",
    steps: [
      {
        card: "floor-basics",
        step: "Finding the greatest whole number of sandwiches",
        attempt: "I divided the budget by the sandwich price and got a decimal.",
        tip: "Round the affordable sandwich count down before spending the balance on drinks."
      },
      {
        card: "organized-listing",
        step: "Tracking the money left for drinks",
        attempt: "I tried combinations of sandwiches and drinks.",
        tip: "Start with the most sandwiches possible and track the remaining dollars in a second column."
      }
    ],
    check: "Count both kinds of items, then check that one more sandwich would exceed the budget."
  },
  "2019-amc-8-20": {
    insight: "The expression inside the outer square can have either sign, and each resulting positive square has two roots.",
    practiceCard: "absolute-value-rules",
    steps: [
      {
        card: "absolute-value-rules",
        step: "Taking both square-root branches",
        attempt: "I took the positive square root of the outside square.",
        tip: "Write both possible values of the inner expression before solving either equation."
      },
      {
        card: "organized-listing",
        step: "Counting distinct roots",
        attempt: "I expanded the equation or tested possible roots.",
        tip: "Keep a separate list of roots for each inner value, then count the distinct entries."
      }
    ],
    check: "List the distinct roots from both branches and substitute them into the original equation."
  },
  "2017-amc-10a-16": {
    insight: "At any return time, the horses at the start are exactly those whose lap times divide that time.",
    practiceCard: "lcm-common-multiples",
    steps: [
      {
        card: "lcm-common-multiples",
        step: "Connecting lap times to common multiples",
        attempt: "I tried finding when all ten horses return.",
        tip: "Fix a time first and identify exactly which lap times divide it."
      },
      {
        card: "organized-listing",
        step: "Proving the return time is earliest",
        attempt: "I tested return times but lost track of the horses.",
        tip: "List eligible divisors for each smaller time to justify the minimum."
      }
    ],
    check: "Check the smaller times for minimality, then report the digit sum of the first qualifying time."
  },
  "2017-amc-10a-19": {
    insight: "Seat Alice first, since her allowed neighbors determine whether the end seats and interior seats need different counts.",
    practiceCard: "casework-method",
    steps: [
      {
        card: "casework-method",
        step: "Splitting by Alice’s position",
        attempt: "I tried placing people from left to right.",
        tip: "Place Alice first and separate end seats from interior seats."
      },
      {
        card: "permutations-combinations",
        step: "Counting arrangements inside a case",
        attempt: "I chose Alice’s neighbors but got stuck filling the seats.",
        tip: "Fix the neighbors, then count the orders of the distinct people still free."
      }
    ],
    check: "Check each case against all three forbidden adjacencies and count swaps of distinct people."
  },
  "2018-pumac-division-b-geometry-2": {
    insight: "A slice through the cone’s axis reveals a right triangle joining the sphere center, the base center and the base rim.",
    practiceCard: "pythagorean-theorem",
    steps: [
      {
        card: "pythagorean-theorem",
        step: "Finding the base plane’s distance from the sphere center",
        attempt: "I sketched the solids but could not find the height.",
        tip: "Slice through the cone axis and draw a radius to the base rim."
      },
      {
        card: "prism-pyramid-volumes",
        step: "Using the cone height in its volume formula",
        attempt: "I wrote the volume formula but used the center-to-base distance as the height.",
        tip: "Measure from the apex to the base plane before substituting into the volume formula."
      }
    ],
    check: "Use the height condition to choose between the two possible base planes before computing the cone volume."
  },
  "2018-amc-10b-16": {
    insight: "A cube differs from its base by the product of three consecutive integers, so replacing every cube by its base preserves the sum modulo six.",
    practiceCard: "consecutive-product-factorial",
    steps: [
      {
        card: "consecutive-product-factorial",
        step: "Proving divisibility by six",
        attempt: "I tried to recover the individual sequence terms.",
        tip: "Factor each cube minus its base and locate factors of two and three."
      },
      {
        card: "cycle-hunting",
        step: "Finding the final power modulo six",
        attempt: "I reduced the cubes but tried to calculate the large power.",
        tip: "Write the first few residues of powers of two and match the exponent’s parity."
      }
    ],
    check: "Write out the first two powers of 2 modulo 6 and check which residue belongs to an even exponent."
  },
  "2018-pumac-division-b-number-theory-2": {
    insight: "The first power alternates in sign modulo 13, so look for the exponents where the second power cancels it.",
    practiceCard: "cycle-hunting",
    steps: [
      {
        card: "modular-basics",
        step: "Reducing the two bases modulo thirteen",
        attempt: "I tried computing the powers themselves.",
        tip: "Replace 25 with minus one before examining its powers."
      },
      {
        card: "cycle-hunting",
        step: "Combining the two residue cycles",
        attempt: "I listed residues but could not tell which exponents cancel.",
        tip: "Align the two cycles by exponent and mark the positions where their sum is zero."
      }
    ],
    check: "Test the parity and the power cycle together, then check both endpoints of the resulting progression."
  },
  "2018-amc-10b-17": {
    insight: "The equal octagon sides and equal bottom setbacks force all four corner right triangles to have matching legs.",
    practiceCard: "pythagorean-theorem",
    steps: [
      {
        card: "pythagorean-theorem",
        step: "Setting up the corner right triangle",
        attempt: "I tried using the whole rectangle’s diagonal.",
        tip: "Draw a single corner triangle and express its two legs using the octagon side."
      },
      {
        card: "triangle-congruence",
        step: "Proving the corner lengths match",
        attempt: "I assumed the four corners matched from the picture.",
        tip: "Start with the given equal setbacks and compare the bottom triangles by hypotenuse and leg."
      },
      {
        card: "quadratic-formula",
        step: "Solving the side-length equation",
        attempt: "I found a quadratic but could not extract the side length.",
        tip: "Solve the side-length quadratic and use the rectangle to reject the negative root."
      }
    ],
    check: "Check that the positive root fits inside the rectangle and that the sum of the requested coefficients includes the negative constant.",
    practiceChoices: [
      ["pythagorean-theorem", "Setting up a right triangle"],
      ["triangle-congruence", "Proving that the corner lengths match"]
    ]
  },
  "2007-aime-i-9": {
    insight: "The two tangency points divide the hypotenuse into two exterior-angle tangent lengths and a middle segment equal to one circle diameter.",
    practiceCard: "tangent-facts",
    steps: [
      {
        card: "tangent-facts",
        step: "Locating the tangency points",
        attempt: "I drew the circles but did not know which lengths to mark.",
        tip: "Drop the perpendicular radii to the hypotenuse and split it at their feet."
      },
      {
        card: "half-angle",
        step: "Expressing the end lengths using the radius",
        attempt: "I found the hypotenuse but could not express the two end segments.",
        tip: "Draw the exterior angle bisector to a circle center and write a half-angle tangent ratio."
      },
      {
        card: "tangent-circles",
        step: "Finding the middle segment between the two feet",
        attempt: "I worked with each circle separately.",
        tip: "Join the centers and project that segment onto the common tangent."
      }
    ],
    check: "Check that the three lengths add to the hypotenuse and that the final answer uses the reduced radius fraction."
  },
  "2007-aime-i-14": {
    insight: "Writing the same symmetric expression for neighboring pairs reveals a constant and turns the product recurrence into a linear one.",
    practiceCard: "invariants-coloring",
    steps: [
      {
        card: "invariants-coloring",
        step: "Finding an expression preserved between pairs",
        attempt: "I generated more terms and the numbers grew too large.",
        tip: "Use the product relation to rewrite the same symmetric quotient for two adjacent pairs."
      },
      {
        card: "linear-recurrence",
        step: "Converting the invariant into a growth argument",
        attempt: "I found a constant ratio expression but did not know how to use it.",
        tip: "Rearrange the invariant into a linear recurrence and compare successive positive terms."
      },
      {
        card: "floor-basics",
        step: "Bounding the final quotient",
        attempt: "I approximated the quotient and rounded it.",
        tip: "Write the quotient as an integer minus a positive fraction and bound that fraction strictly below one."
      }
    ],
    check: "Bound the correction to the integer strictly between zero and one before taking the floor."
  }
};

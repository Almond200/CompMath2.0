// Post-attempt guidance. The practice card targets the first useful move on this problem.
window.MATH_REVIEW_GUIDANCE = {
  "2011-aime-ii-2": {
    "practiceCard": "pythagorean-theorem",
    "insight": "Each segment crosses the full width. Equal lengths determine the magnitudes of the vertical changes, so check their directions before adding them.",
    "check": "With three distinct crossings the points rise by one third of the side each time. A downward middle step would retrace a diagonal.",
    "diagnostic": {
      "question": "Which step in finding the area of the square needs practice?",
      "choices": {
        "concept": {
          "label": "Matching right triangles",
          "task": "Draw the horizontal and vertical parts of each segment. Which leg and hypotenuse stay fixed?",
          "card": "pythagorean-theorem"
        },
        "starting": {
          "label": "Placing the two side points",
          "task": "Put AB at the bottom. Mark the height of E above A and the drop of F below C."
        },
        "recognition": {
          "label": "Finding the middle change",
          "task": "Express both point heights above AB using the side and one end rise. Subtract the two heights."
        },
        "carelessness": {
          "label": "Checking the sign",
          "task": "Solve both branches of the absolute value equation and draw the resulting positions of E and F."
        },
        "timing": {
          "label": "Using the scale",
          "task": "Once the changes are known, write the area directly from one right triangle without extracting a square root."
        },
        "connect": {
          "label": "Checking a different length",
          "task": "Replace 30 by 10. Determine how the area scales and check both vertical directions."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Use your placement to verify all three lengths and check whether either point coincides with a vertex."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2023-smt-discrete-7": {
    "practiceCard": "permutations-combinations",
    "insight": "Compare two congruent inputs against an input whose image has residue opposite to one of their images. This exposes the induced permutation of residues.",
    "check": "There are two independent layers of choice: the permutation of opposite residue pairs and the seventeen bijections within the classes. Take powers of two only after counting both layers.",
    "diagnostic": {
      "question": "Which step in counting the residue-preserving bijections needs practice?",
      "choices": {
        "concept": {
          "label": "Showing the residue map exists",
          "task": "For two congruent inputs choose a third input whose image cancels the image of the first. Apply the biconditional to both sums.",
          "card": "modular-basics"
        },
        "starting": {
          "label": "Proving that zero is fixed",
          "task": "Let h be the preimage residue of zero. Substitute the pair h,0 into the residue condition."
        },
        "recognition": {
          "label": "Pairing the nonzero residues",
          "task": "List the eight unordered pairs of opposite nonzero residues. Decide which assignments between pairs preserve cancellation."
        },
        "carelessness": {
          "label": "Counting orientations",
          "task": "After matching two opposite pairs, count the possible images of a designated member of the input pair.",
          "card": "permutations-combinations"
        },
        "timing": {
          "label": "Lifting back to the whole set",
          "task": "For a fixed permutation of residues, count the bijections on one 17-element class and combine the seventeen independent choices."
        },
        "connect": {
          "label": "Taking the final valuation",
          "task": "Compute the powers of two in 8! and 17! separately, including the term from 16 in the latter.",
          "card": "legendres-formula"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Prove your counted maps satisfy both directions of the condition and compare your result with the factor for the within-class permutations."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2023-smt-discrete-4": {
    "practiceCard": "geometric-distribution",
    "insight": "Track the signs of successive turns. Draw two equal signs and two alternating signs, then look for a direction of strictly increasing progress.",
    "check": "The first turn establishes the sign to compare with. The final segment that closes the triangle counts in the waiting time.",
    "diagnostic": {
      "question": "Which part of the turning walk needs practice?",
      "choices": {
        "concept": {
          "label": "Recognizing the stopping pattern",
          "task": "Draw three consecutive unit segments with two clockwise turns. Check where the third segment ends."
        },
        "starting": {
          "label": "Ruling out an earlier hit",
          "task": "For alternating signs, project both possible segment directions onto their common angle bisector."
        },
        "recognition": {
          "label": "Finding the chance to continue",
          "task": "Given a safe path and the preceding sign, determine how many of the two next turns keep the path safe."
        },
        "carelessness": {
          "label": "Counting the initial segments",
          "task": "Identify how many segments have already been drawn when there is first a sign with which to compare a new turn."
        },
        "timing": {
          "label": "Using the geometric waiting time",
          "task": "Count draws up to and including the first turn that matches its predecessor.",
          "card": "geometric-distribution"
        },
        "connect": {
          "label": "Checking by a recurrence",
          "task": "Let E be the additional number of segments after the initial two. Condition on whether the next turn repeats.",
          "card": "expected-value"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check both that repeated signs force a hit and that an arbitrarily long alternating sequence cannot produce one."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-bmt-discrete-math-5": {
    "practiceCard": "tree-basics",
    "insight": "Count how many edges a connected graph can lose before it has to be a tree. Check whether any safe move is available at that point.",
    "check": "The player who starts a turn on the tree loses. Test n=2 and n=3 to orient the parity condition correctly.",
    "diagnostic": {
      "question": "Which step in the edge-removal game needs practice?",
      "choices": {
        "concept": {
          "label": "Finding a safe deletion",
          "task": "Show that removing an edge on a cycle leaves its endpoints connected by the rest of the cycle.",
          "card": "tree-basics"
        },
        "starting": {
          "label": "Identifying the losing position",
          "task": "Prove that every edge of a connected acyclic graph is a bridge."
        },
        "recognition": {
          "label": "Counting the safe moves",
          "task": "Subtract the number of tree edges from the edge count of the starting complete graph."
        },
        "carelessness": {
          "label": "Orienting the winning parity",
          "task": "Play the cases n=2 and n=3, keeping track of who faces the first unavoidable disconnection."
        },
        "timing": {
          "label": "Reducing modulo four",
          "task": "Test the four possible residues in (n−1)(n−2)/2, doing the division before reducing modulo two.",
          "card": "modular-basics"
        },
        "connect": {
          "label": "Summing eligible sizes",
          "task": "Write the two progressions and check that n=100 is included."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Explain why choosing different safe edges can change the resulting tree but cannot change the number of safe turns."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-bmt-discrete-math-2": {
    "practiceCard": "stars-and-bars",
    "insight": "Count the ordered list of five subject totals. Then check that it can be divided among six students so no student receives a subject twice.",
    "check": "For a subject with at least seven students, subtract seven before applying stars and bars. Account for all five possible choices of that subject.",
    "diagnostic": {
      "question": "Which step in counting subject distributions needs practice?",
      "choices": {
        "concept": {
          "label": "Deciding what is being counted",
          "task": "Write a five-entry vector of subject totals. Explain why permuting the students preserves this vector."
        },
        "starting": {
          "label": "Counting without the upper bound",
          "task": "Distribute twelve identical enrollments among five labeled subjects before limiting each total.",
          "card": "stars-and-bars"
        },
        "recognition": {
          "label": "Correcting for oversubscription",
          "task": "Choose the subject with at least seven enrollments, subtract seven, then distribute the remaining five.",
          "card": "complementary-counting"
        },
        "carelessness": {
          "label": "Checking the factor of five",
          "task": "Compute the subtraction for one forbidden subject and for all five. Compare both numbers with the unrestricted total."
        },
        "timing": {
          "label": "Avoiding unnecessary overlap cases",
          "task": "Explain why a total of twelve prevents two subjects from each receiving at least seven."
        },
        "connect": {
          "label": "Realizing a legal distribution",
          "task": "Arrange each subject’s slots consecutively and pair each of the first six with the slot six places later."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Verify that your enumeration counts every achievable five-entry vector exactly once, independent of student identities."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-algebra-3": {
    "practiceCard": "coefficient-extraction",
    "insight": "Every such quadratic is (x−17)(x−r) with r an integer from 0 to 34. Its coefficient sum is its value at x=1, which is 16r−16.",
    "check": "There are 35 polynomials, and the average of 16r−16 over them is 16·17−16=256; 35·256=8960.",
    "diagnostic": {
      "question": "Which step in computing the sum needs practice?",
      "choices": {
        "concept": {
          "label": "Sum of coefficients",
          "task": "Explain why the sum of the coefficients of a polynomial is its value at x=1.",
          "card": "coefficient-extraction"
        },
        "starting": {
          "label": "Describing Karl's polynomials",
          "task": "Write every monic quadratic with root 17 as (x−17)(x−r)."
        },
        "recognition": {
          "label": "The other root is an integer",
          "task": "Use the x-coefficient −(17+r) to show r is an integer."
        },
        "carelessness": {
          "label": "The range of r",
          "task": "Turn 'the roots differ by at most 17' into 0≤r≤34, including both ends."
        },
        "timing": {
          "label": "Adding polynomial by polynomial",
          "task": "Sum the coefficient sums as one arithmetic series.",
          "card": "arithmetic-series"
        },
        "connect": {
          "label": "Including the double root",
          "task": "Check whether r=17, a double root, should be counted."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Recompute the total as 35 times the average value 256."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-algebra-4": {
    "practiceCard": "functional-substitution",
    "insight": "The map x→8−x swaps 2 and 6. Substituting both values gives two equations in f(2) and f(6).",
    "check": "f(2)=68/3 and f(6)=−28/3 give 68/3+2(−28/3)=4 and −28/3+2(68/3)=36.",
    "diagnostic": {
      "question": "Which step in finding f(2) needs practice?",
      "choices": {
        "concept": {
          "label": "Substituting a paired value",
          "task": "Substitute x and 8−x to get a second equation with the same two unknowns.",
          "card": "functional-substitution"
        },
        "starting": {
          "label": "Choosing the substitutions",
          "task": "Find the value whose partner under x→8−x is 2."
        },
        "recognition": {
          "label": "Seeing the pairing",
          "task": "Notice that replacing x by 8−x turns f(8−x) back into f(x)."
        },
        "carelessness": {
          "label": "Solving the system",
          "task": "Solve f(2)+2f(6)=4 and f(6)+2f(2)=36 carefully."
        },
        "timing": {
          "label": "Finding f in general",
          "task": "Only two values are needed; skip solving for f(x) at every x."
        },
        "connect": {
          "label": "Squaring the right value",
          "task": "Use x²=36 when x=6, not when x=2."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Substitute your f(2) and f(6) back into both equations."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-algebra-5": {
    "practiceCard": "tangency-condition",
    "insight": "A line meets a parabola once when the combined quadratic has discriminant 0. That condition is itself a quadratic in b, so Vieta's formulas give b₁²+b₂².",
    "check": "b=2±4√5: their squares are 84±16√5, which add to 168.",
    "diagnostic": {
      "question": "Which step in finding b₁²+b₂² needs practice?",
      "choices": {
        "concept": {
          "label": "Tangency and the discriminant",
          "task": "Explain why one intersection point means the combined quadratic has a double root.",
          "card": "tangency-condition"
        },
        "starting": {
          "label": "Combining the equations",
          "task": "Set the line equal to the parabola and collect terms in x."
        },
        "recognition": {
          "label": "A quadratic in b",
          "task": "Write the discriminant condition as a quadratic equation in b."
        },
        "carelessness": {
          "label": "Signs in the discriminant",
          "task": "Check that the constant term is 3+17=20, not 3−17."
        },
        "timing": {
          "label": "Finding each b",
          "task": "Use the sum and product of the b-values instead of computing each one.",
          "card": "vietas-quadratic"
        },
        "connect": {
          "label": "Sum of squares",
          "task": "Write b₁²+b₂²=(b₁+b₂)²−2b₁b₂."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Compute b=2±4√5 and add their squares."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-geometry-1": {
    "practiceCard": "thales-theorem",
    "insight": "D is equidistant from A, B and C, so it is the center of a circle through all three, and AB is a diameter. The angle at C is therefore a right angle.",
    "check": "AB=10, AC=7, BC=√51: 49+51=100.",
    "diagnostic": {
      "question": "Which step in finding BC needs practice?",
      "choices": {
        "concept": {
          "label": "Angles in a semicircle",
          "task": "Explain why C sees the diameter AB at a right angle.",
          "card": "thales-theorem"
        },
        "starting": {
          "label": "Using the equal lengths",
          "task": "Draw the circle centred at D through A, B and C."
        },
        "recognition": {
          "label": "Seeing the right angle",
          "task": "Use the isosceles triangles ACD and BCD to show ∠ACB=∠A+∠B."
        },
        "carelessness": {
          "label": "The hypotenuse",
          "task": "Use AB=AD+DB=10 as the hypotenuse."
        },
        "timing": {
          "label": "Law of cosines",
          "task": "Find the right angle first; then no cosine is needed."
        },
        "connect": {
          "label": "Pythagorean theorem",
          "task": "Compute √(10²−7²).",
          "card": "pythagorean-theorem"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that 7² plus your BC² equals 10²."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-geometry-2": {
    "practiceCard": "pythagorean-theorem",
    "insight": "The diagonal is a diameter of length 8, so a²+b²=64. With ab=32, (a−b)²=0 and the rectangle is a square.",
    "check": "Side 4√2: area 32, diagonal 4√2·√2=8.",
    "diagnostic": {
      "question": "Which step in finding the perimeter needs practice?",
      "choices": {
        "concept": {
          "label": "The diagonal of a rectangle",
          "task": "Write the diagonal of an a-by-b rectangle and set it equal to the diameter.",
          "card": "pythagorean-theorem"
        },
        "starting": {
          "label": "Setting up the equations",
          "task": "Write one equation from the area and one from the diagonal."
        },
        "recognition": {
          "label": "Seeing the square",
          "task": "Compute (a−b)² from a²+b² and ab."
        },
        "carelessness": {
          "label": "Equality in AM-GM",
          "task": "Explain why a²+b²=2ab forces a=b.",
          "card": "am-gm"
        },
        "timing": {
          "label": "Solving for a and b separately",
          "task": "Find a+b directly: (a+b)²=64+64."
        },
        "connect": {
          "label": "From side to perimeter",
          "task": "Multiply the side 4√2 by four."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that your rectangle has area 32 and diagonal 8."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-geometry-4": {
    "practiceCard": "midsegment-theorem",
    "insight": "Each side of the section is a midsegment of a face, parallel to BC or to AD and half as long. Opposite edges of a regular tetrahedron are perpendicular, so the section is a square of side 1/2.",
    "check": "A square with side 1/2 has area 1/4; its diagonals MO and NP both join midpoints of opposite edges, length √2/2.",
    "diagnostic": {
      "question": "Which step in finding the area needs practice?",
      "choices": {
        "concept": {
          "label": "Midsegments in the faces",
          "task": "Show that the segment joining the midpoints of AB and AC is parallel to BC and half as long.",
          "card": "midsegment-theorem"
        },
        "starting": {
          "label": "Finding the fourth vertex",
          "task": "Find where the plane meets the edge BD."
        },
        "recognition": {
          "label": "Seeing the shape",
          "task": "Show the section is a parallelogram with sides parallel to BC and AD."
        },
        "carelessness": {
          "label": "Opposite edges are perpendicular",
          "task": "Explain why BC is perpendicular to AD in a regular tetrahedron.",
          "card": "regular-tetrahedron"
        },
        "timing": {
          "label": "Coordinates in space",
          "task": "Use midsegments and one symmetry fact instead of computing a 3D cross-section."
        },
        "connect": {
          "label": "Rhombus or square",
          "task": "Check the angle of the rhombus before using side² as the area."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Place the tetrahedron at alternate vertices of a cube and compute the section there."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-advanced-2": {
    "practiceCard": "mean-median-mode",
    "insight": "The median depends on where x sits among 24, 27, 55, 64. The median condition forces x<55, which bounds the prime mean between 34 and 45.",
    "check": "x=15: mean 37, median 27. x=45: mean 43, median 45. Both work; x=35 has median 35.",
    "diagnostic": {
      "question": "Which step in finding the values of x needs practice?",
      "choices": {
        "concept": {
          "label": "Median of a list",
          "task": "Find the median of 24, 27, 55, 64, x when x is small, middle-sized or large.",
          "card": "mean-median-mode"
        },
        "starting": {
          "label": "Using the median condition first",
          "task": "Decide which values of x keep the median a multiple of 3."
        },
        "recognition": {
          "label": "Bounding the mean",
          "task": "Use x<55 to find the possible primes (170+x)/5."
        },
        "carelessness": {
          "label": "Checking each candidate",
          "task": "Test the median for each of x=15, 35 and 45.",
          "card": "casework-method"
        },
        "timing": {
          "label": "Trying many x",
          "task": "Bound x first so only three primes remain."
        },
        "connect": {
          "label": "Integer mean",
          "task": "Note that (170+x)/5 must be an integer, so x is a multiple of 5."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check the mean and the median for each value of x you found."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-advanced-3": {
    "practiceCard": "geometric-probability",
    "insight": "Plot the two random times as a point in a 2-by-2 square. Sleeping 6 to 7 hours is a diagonal band in that square.",
    "check": "The band is the half of the square below the diagonal minus a corner triangle of area 1/2: 2−1/2=3/2, and (3/2)/4=3/8.",
    "diagnostic": {
      "question": "Which step in finding the probability needs practice?",
      "choices": {
        "concept": {
          "label": "Probability as area",
          "task": "Represent the two independent uniform times as a point in a square and the event as a region.",
          "card": "geometric-probability"
        },
        "starting": {
          "label": "Setting up the variables",
          "task": "Measure the two times from 4 AM and 11 AM so both run from 0 to 2."
        },
        "recognition": {
          "label": "Writing the condition",
          "task": "Write the sleep length in terms of the two variables and the 7-hour gap."
        },
        "carelessness": {
          "label": "Area of the band",
          "task": "Compute the band's area as a triangle minus a smaller triangle."
        },
        "timing": {
          "label": "Averaging over cases",
          "task": "Use the square picture instead of conditioning on the bedtime."
        },
        "connect": {
          "label": "Which side of the line",
          "task": "Check whether 6 to 7 hours means b−a between −1 and 0 or between 0 and 1."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Sketch the square and shade the band before computing its area."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-advanced-4": {
    "practiceCard": "permutations-combinations",
    "insight": "Fixing the first digit leaves 6!=720 orderings, fixing two leaves 5!=120, and so on. Divide the position by these block sizes to read off each digit.",
    "check": "Before 3657214 come 2·720+4·120+3·24+3·6+1·2=2012 numbers, so it is the 2013th.",
    "diagnostic": {
      "question": "Which step in finding the number needs practice?",
      "choices": {
        "concept": {
          "label": "Counting arrangements",
          "task": "Count the permutations that start with a given digit, and with two given digits.",
          "card": "permutations-combinations"
        },
        "starting": {
          "label": "Organizing by blocks",
          "task": "Group the sorted list into blocks by the first digit, then by the second."
        },
        "recognition": {
          "label": "Off-by-one positions",
          "task": "Decide whether to work with 2013 or with the 2012 numbers that come before it."
        },
        "carelessness": {
          "label": "Remaining digits",
          "task": "After each step, list the digits not yet used in increasing order.",
          "card": "organized-listing"
        },
        "timing": {
          "label": "Listing permutations",
          "task": "Skip whole blocks of 720, 120, 24, … instead of listing."
        },
        "connect": {
          "label": "Reading the remainder",
          "task": "Turn each quotient into a position among the unused digits."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Count how many permutations come before your answer and check it is 2012."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-general-1": {
    "practiceCard": "setting-up-proportions",
    "insight": "The pigeons are the fraction 1−2/3−1/8=5/24 of all birds. Five birds make 5/24, so there are 24 birds.",
    "check": "16 robins, 3 penguins and 5 pigeons make 24 birds.",
    "diagnostic": {
      "question": "Which step in finding the number of robins needs practice?",
      "choices": {
        "concept": {
          "label": "From a part to the whole",
          "task": "If 5 birds are 5/24 of the total, set up the proportion for the total.",
          "card": "setting-up-proportions"
        },
        "starting": {
          "label": "Finding the pigeons' fraction",
          "task": "Subtract the robins' and penguins' fractions from 1."
        },
        "recognition": {
          "label": "Adding fractions",
          "task": "Add 2/3 and 1/8 over the common denominator 24."
        },
        "carelessness": {
          "label": "Answering the question",
          "task": "Take 2/3 of the total, not the total itself."
        },
        "timing": {
          "label": "Guessing totals",
          "task": "Use the pigeons' fraction rather than testing totals."
        },
        "connect": {
          "label": "Checking the total",
          "task": "Check that the three counts add to the total."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that your robins, penguins and pigeons add up to the total."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-general-2": {
    "practiceCard": "setting-up-proportions",
    "insight": "Divide each supply by the amount one pizza needs. The smallest quotient is the limit; the four toppings form one 35-pound pool.",
    "check": "80 pizzas need exactly 20 lb of cheese, and less than the supply of everything else.",
    "diagnostic": {
      "question": "Which step in finding the number of pizzas needs practice?",
      "choices": {
        "concept": {
          "label": "Amount per item",
          "task": "Find how many pizzas a supply allows by dividing it by the amount per pizza.",
          "card": "setting-up-proportions"
        },
        "starting": {
          "label": "Finding the limit",
          "task": "Compute a limit for every ingredient and take the smallest."
        },
        "recognition": {
          "label": "Pooling the toppings",
          "task": "Notice that any topping can be used, so add the four topping supplies."
        },
        "carelessness": {
          "label": "Dividing by fractions",
          "task": "Compute 20÷(1/4)=80 and 20÷(1/6)=120."
        },
        "timing": {
          "label": "Checking one ingredient at a time",
          "task": "List all four limits at once and compare."
        },
        "connect": {
          "label": "Reading the recipe",
          "task": "Check which amount goes with cheese, sauce and toppings."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that your number of pizzas uses no more than each supply."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-general-3": {
    "practiceCard": "permutations-combinations",
    "insight": "The hand must come from the 4 queens and 4 jacks, so count 5-card subsets of those 8 cards.",
    "check": "C(8,5)=C(8,3)=8·7·6/6=56.",
    "diagnostic": {
      "question": "Which step in counting the hands needs practice?",
      "choices": {
        "concept": {
          "label": "Choosing a subset",
          "task": "Count the 5-card subsets of an 8-card set.",
          "card": "permutations-combinations"
        },
        "starting": {
          "label": "Restricting the deck",
          "task": "Count the cards that a liked hand may contain."
        },
        "recognition": {
          "label": "Ignoring the split",
          "task": "Notice that you need not split by the number of queens."
        },
        "carelessness": {
          "label": "Computing C(8,5)",
          "task": "Use C(8,5)=C(8,3)."
        },
        "timing": {
          "label": "Casework on queens",
          "task": "One binomial coefficient replaces the casework on the number of queens."
        },
        "connect": {
          "label": "Order of cards",
          "task": "Count hands, not ordered deals."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Recount by cases on the number of queens and compare."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-general-4": {
    "practiceCard": "lcm-common-multiples",
    "insight": "Being divisible by 2, 3, 5 and 7 means being divisible by 2·3·5·7=210.",
    "check": "9030/210=43, and 42·210=8820<9000.",
    "diagnostic": {
      "question": "Which step in finding the number needs practice?",
      "choices": {
        "concept": {
          "label": "Common multiples",
          "task": "Explain why a number divisible by 2, 3, 5 and 7 is divisible by 210.",
          "card": "lcm-common-multiples"
        },
        "starting": {
          "label": "Listing the first primes",
          "task": "List the first four primes."
        },
        "recognition": {
          "label": "Combining the conditions",
          "task": "Replace the four conditions by one."
        },
        "carelessness": {
          "label": "Dividing 9000 by 210",
          "task": "Find the quotient 42.86 and round up."
        },
        "timing": {
          "label": "Testing numbers above 9000",
          "task": "Divide once instead of testing 9001, 9002, …"
        },
        "connect": {
          "label": "Strictly over 9000",
          "task": "Check that your multiple is greater than 9000."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Divide your answer by 2, 3, 5 and 7."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-general-7": {
    "practiceCard": "unfold-the-surface",
    "insight": "Unfold the two faces the ant crosses into a 1-by-2 rectangle; its shortest path is that rectangle's diagonal, √5.",
    "check": "√5≈2.236 and √3≈1.732, so the difference is about 0.504.",
    "diagnostic": {
      "question": "Which step in comparing the paths needs practice?",
      "choices": {
        "concept": {
          "label": "Unfolding a surface",
          "task": "Unfold two adjacent faces of a cube into a plane and draw the straight path.",
          "card": "unfold-the-surface"
        },
        "starting": {
          "label": "Starting the ant's path",
          "task": "Decide which faces the shortest surface path crosses."
        },
        "recognition": {
          "label": "Seeing the rectangle",
          "task": "Show that two adjacent faces unfold into a 1-by-2 rectangle."
        },
        "carelessness": {
          "label": "Space diagonal",
          "task": "Compute the cube's space diagonal √(1+1+1).",
          "card": "space-diagonal"
        },
        "timing": {
          "label": "Paths along edges",
          "task": "Compare with the straight path on the unfolded faces, not an edge route."
        },
        "connect": {
          "label": "Subtracting in the right order",
          "task": "Subtract the fly's length from the ant's."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that √5 is shorter than any path along edges, which has length 3."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-general-8": {
    "practiceCard": "exponent-laws",
    "insight": "After k years there are 2ᵏ pairs. A mismatched pair takes any left shoe and a right shoe from one of the other 2ᵏ−1 pairs.",
    "check": "2017: 16·15=240; 2018: 32·31=992.",
    "diagnostic": {
      "question": "Which step in finding the year needs practice?",
      "choices": {
        "concept": {
          "label": "Repeated doubling",
          "task": "Write the number of pairs in year 2013+k as a power of 2.",
          "card": "exponent-laws"
        },
        "starting": {
          "label": "Counting mismatched pairs",
          "task": "Count the ways to choose a left shoe and a right shoe from different pairs.",
          "card": "permutations-combinations"
        },
        "recognition": {
          "label": "Ordered versus unordered",
          "task": "Explain why a left–right choice is already ordered, so there is no division by 2."
        },
        "carelessness": {
          "label": "Counting years",
          "task": "Check which year has 2⁵ pairs when 2013 has 2⁰."
        },
        "timing": {
          "label": "Year-by-year listing",
          "task": "Solve n(n−1)≥500 for n first."
        },
        "connect": {
          "label": "Reading 'at least'",
          "task": "Check that 992 meets 'at least 500' and 240 does not."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "List the pairs and mismatched counts for 2016 to 2018."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-general-10": {
    "practiceCard": "cycle-hunting",
    "insight": "Modulo 7 the sequence is 1, 1, 1, 5, 2, 4 and then repeats, because three consecutive 1s come back and each term depends only on the three before it.",
    "check": "a₃=1+3+1=5, a₄=5+3+1=9≡2, a₅=2+15+1=18≡4, a₆=4+6+5=15≡1.",
    "diagnostic": {
      "question": "Which step in finding the remainder needs practice?",
      "choices": {
        "concept": {
          "label": "Finding a period",
          "task": "Compute terms until the starting block of three repeats, then use the period.",
          "card": "cycle-hunting"
        },
        "starting": {
          "label": "Working modulo 7",
          "task": "Reduce every term modulo 7 as you compute it.",
          "card": "modular-basics"
        },
        "recognition": {
          "label": "Why the sequence repeats",
          "task": "Explain why a repeated block of three terms forces the sequence to repeat."
        },
        "carelessness": {
          "label": "Using the period",
          "task": "Reduce 2013 modulo 6 and match it to the right term."
        },
        "timing": {
          "label": "Computing actual terms",
          "task": "Reduce mod 7 at each step instead of computing large terms."
        },
        "connect": {
          "label": "Indexing from 0",
          "task": "Count the terms from a₀ when matching 2013≡3 to a₃."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Compute the first twelve terms modulo 7 and check the period."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-general-11": {
    "practiceCard": "cone-formulas",
    "insight": "Only the cone's lateral surface and the hemisphere's curved surface are exposed. The slant height is √(1²+(2√2)²)=3.",
    "check": "3π+2π=5π; the flat circle where they meet is not on the outside.",
    "diagnostic": {
      "question": "Which step in finding the surface area needs practice?",
      "choices": {
        "concept": {
          "label": "Lateral area of a cone",
          "task": "Compute πrℓ with the slant height ℓ.",
          "card": "cone-formulas"
        },
        "starting": {
          "label": "Which surfaces are exposed",
          "task": "Decide which surfaces of the cone and hemisphere are on the outside."
        },
        "recognition": {
          "label": "The slant height",
          "task": "Find ℓ from the radius 1 and height 2√2."
        },
        "carelessness": {
          "label": "Hemisphere area",
          "task": "Use 2πr² for the curved part of a hemisphere.",
          "card": "sphere-formulas"
        },
        "timing": {
          "label": "Volume formulas",
          "task": "This asks for surface area; use the area formulas only."
        },
        "connect": {
          "label": "Diameter versus radius",
          "task": "Halve the diameter 2 before using the formulas."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Add the two exposed areas and check that the joining circle is not counted."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-general-12": {
    "practiceCard": "quadratic-formula",
    "insight": "A quadratic has a real solution when the discriminant b²−4ac is at least 0.",
    "check": "At c=25/4, x²+5x+25/4=(x+5/2)².",
    "diagnostic": {
      "question": "Which step in finding c needs practice?",
      "choices": {
        "concept": {
          "label": "The discriminant",
          "task": "Write the discriminant of x²+5x+c and say when the roots are real.",
          "card": "quadratic-formula"
        },
        "starting": {
          "label": "Setting up the condition",
          "task": "Turn 'at least one real solution' into an inequality."
        },
        "recognition": {
          "label": "The boundary case",
          "task": "Check that a double root counts as a real solution."
        },
        "carelessness": {
          "label": "Solving the inequality",
          "task": "Solve 25−4c≥0 for c."
        },
        "timing": {
          "label": "Trying values of c",
          "task": "Solve the inequality instead of testing values."
        },
        "connect": {
          "label": "Greatest versus least",
          "task": "Check which end of c≤25/4 the question asks for."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Factor the quadratic at your value of c."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-general-14": {
    "practiceCard": "distance-midpoint",
    "insight": "Both run the same distance, 17√5, along the line. The delay is Rob's travel time minus Peter's.",
    "check": "17√5/2−17√5/3=17√5/6≈6.34 seconds.",
    "diagnostic": {
      "question": "Which step in finding t needs practice?",
      "choices": {
        "concept": {
          "label": "The distance formula",
          "task": "Compute the distance from (0,5) to (17,39).",
          "card": "distance-midpoint"
        },
        "starting": {
          "label": "Setting up the times",
          "task": "Write each runner's travel time as distance divided by speed."
        },
        "recognition": {
          "label": "Seeing the common distance",
          "task": "Explain why both runners cover the same distance."
        },
        "carelessness": {
          "label": "Simplifying the radical",
          "task": "Simplify √(17²+34²)=17√5."
        },
        "timing": {
          "label": "Using relative speed",
          "task": "Compare total travel times; no relative speed is needed."
        },
        "connect": {
          "label": "Which time is longer",
          "task": "Subtract Peter's time from Rob's, since Peter starts later."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that both runners arrive at (17,39) at the same moment."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-general-15": {
    "practiceCard": "regular-hexagon-area",
    "insight": "Tile the hexagon with 24 small equilateral triangles of side half the hexagon's side. Triangle PQR covers exactly 9 of them.",
    "check": "With hexagon side 1, PQR is equilateral with side 3/2 and area 9√3/16; the hexagon has area 3√3/2, and the ratio is 3/8.",
    "diagnostic": {
      "question": "Which step in finding the probability needs practice?",
      "choices": {
        "concept": {
          "label": "Area of a regular hexagon",
          "task": "Split a regular hexagon into six equilateral triangles.",
          "card": "regular-hexagon-area"
        },
        "starting": {
          "label": "Choosing a method",
          "task": "Decide between a triangle grid and computing both areas with coordinates."
        },
        "recognition": {
          "label": "Seeing the grid",
          "task": "Divide each of the six triangles into four by joining midpoints."
        },
        "carelessness": {
          "label": "Side of triangle PQR",
          "task": "Show PQR is equilateral with side 3/2 times the hexagon's side.",
          "card": "equilateral-triangle-facts"
        },
        "timing": {
          "label": "Coordinates for every point",
          "task": "Count small triangles instead of computing coordinates."
        },
        "connect": {
          "label": "Counting the small triangles",
          "task": "Count the triangles inside PQR: 6 around the center and 3 more."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Compute both areas with side length 2 and divide."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-general-16": {
    "practiceCard": "counting-blocks",
    "insight": "Treat each pair that must stand together as one block. Arrange the six units, then order the people inside each block.",
    "check": "6!·2·2=2880.",
    "diagnostic": {
      "question": "Which step in counting the arrangements needs practice?",
      "choices": {
        "concept": {
          "label": "Gluing into blocks",
          "task": "Replace each adjacent pair by one block and count the units.",
          "card": "counting-blocks"
        },
        "starting": {
          "label": "Starting the count",
          "task": "Decide how to handle 'must stand next to each other'."
        },
        "recognition": {
          "label": "Counting the units",
          "task": "Count six units: two blocks and four people."
        },
        "carelessness": {
          "label": "Orders inside the blocks",
          "task": "Multiply by 2 for each block's two internal orders."
        },
        "timing": {
          "label": "Casework on positions",
          "task": "Use blocks instead of placing the pairs position by position."
        },
        "connect": {
          "label": "Arranging the units",
          "task": "Arrange the six units in 6! ways.",
          "card": "permutations-combinations"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check the method on four people with one required pair: 3!·2=12."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-general-17": {
    "practiceCard": "circular-segment",
    "insight": "The hypotenuse is a diameter, and the legs cut off two equal segments, each a 90° sector minus a right triangle.",
    "check": "Two segments: 2(25π/4−25/2)=25π/2−25≈14.27.",
    "diagnostic": {
      "question": "Which step in finding the area needs practice?",
      "choices": {
        "concept": {
          "label": "Area of a circular segment",
          "task": "Compute a 90° sector minus the triangle on its chord, for radius 5.",
          "card": "circular-segment"
        },
        "starting": {
          "label": "Identifying the regions",
          "task": "Sketch the circle and the triangle and name the four regions."
        },
        "recognition": {
          "label": "The hypotenuse is a diameter",
          "task": "Explain why the right angle's opposite side is a diameter.",
          "card": "thales-theorem"
        },
        "carelessness": {
          "label": "Sector minus triangle",
          "task": "Subtract the triangle with legs 5 and 5, area 25/2, from each quarter circle."
        },
        "timing": {
          "label": "Coordinates or integration",
          "task": "Use the sector-minus-triangle formula for each segment."
        },
        "connect": {
          "label": "Choosing the smallest regions",
          "task": "Compare the four region areas before adding."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that all four region areas add to 25π."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-general-18": {
    "practiceCard": "casework-method",
    "insight": "Compare the cost of each additional tree: apples cost 1, 3, 5, 7, …; apricots 5 each; plums 1, 7, 19, …. Take the ten cheapest increments.",
    "check": "3 apple, 6 apricot and 1 plum: 9+30+1=40; 2 apple, 7 apricot and 1 plum also gives 40.",
    "diagnostic": {
      "question": "Which step in finding the least space needs practice?",
      "choices": {
        "concept": {
          "label": "Organizing the cases",
          "task": "Fix the number of plum trees, then choose apple and apricot counts.",
          "card": "casework-method"
        },
        "starting": {
          "label": "Extra cost of one more tree",
          "task": "Compute n²−(n−1)² and n³−(n−1)³ for small n."
        },
        "recognition": {
          "label": "Seeing the greedy choice",
          "task": "Explain why the ten smallest extra costs give the minimum."
        },
        "carelessness": {
          "label": "Adding the costs",
          "task": "Recompute n² + 5m + k³ for your counts."
        },
        "timing": {
          "label": "Checking every split",
          "task": "Compare extra costs instead of trying all 66 splits."
        },
        "connect": {
          "label": "Ties at cost 5",
          "task": "Notice that the third apple tree and an apricot tree both cost 5."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Compute the space for your counts and for one tree moved to another type."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-general-19": {
    "practiceCard": "trig-area",
    "insight": "With sides 2 and 3 the area is 3 sin θ, which equals 3 only when θ=90°.",
    "check": "A right triangle with legs 2 and 3 has area 3 and hypotenuse √13.",
    "diagnostic": {
      "question": "Which step in finding the third side needs practice?",
      "choices": {
        "concept": {
          "label": "Area from two sides",
          "task": "Write the area as ½ab sin θ.",
          "card": "trig-area"
        },
        "starting": {
          "label": "Using the area",
          "task": "Set the area formula equal to 3."
        },
        "recognition": {
          "label": "Seeing the right angle",
          "task": "Explain why sin θ=1 forces a right angle."
        },
        "carelessness": {
          "label": "The hypotenuse",
          "task": "Compute √(2²+3²).",
          "card": "pythagorean-theorem"
        },
        "timing": {
          "label": "Heron's formula",
          "task": "The sine formula is much shorter than solving Heron's formula for the third side."
        },
        "connect": {
          "label": "Which side is unknown",
          "task": "Check that 2 and 3 are the sides around the angle."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Compute the area of your triangle with Heron's formula."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-general-20": {
    "practiceCard": "expected-value",
    "insight": "The score is constant on each ring between radii k−1 and k. Those rings have areas π, 3π, 5π, 7π, 9π and scores 5, 4, 3, 2, 1.",
    "check": "5·1+4·3+3·5+2·7+1·9=55, and 55/25=11/5.",
    "diagnostic": {
      "question": "Which step in finding the expected score needs practice?",
      "choices": {
        "concept": {
          "label": "Expected value as a weighted average",
          "task": "Multiply each score by its probability and add.",
          "card": "expected-value"
        },
        "starting": {
          "label": "Splitting the target",
          "task": "Find the distances x where ⌈5−x⌉ changes value."
        },
        "recognition": {
          "label": "Ring probabilities",
          "task": "Compute each ring's area as a fraction of the whole target.",
          "card": "geometric-probability"
        },
        "carelessness": {
          "label": "The ceiling function",
          "task": "Check the score on the ring 0<x≤1 is 5, not 4."
        },
        "timing": {
          "label": "Integrating over x",
          "task": "Use the five rings instead of integrating the score."
        },
        "connect": {
          "label": "Radius versus diameter",
          "task": "Use the radius 5, not the diameter 10."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that the ring probabilities add to 1."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-general-23": {
    "practiceCard": "vietas-quadratic",
    "insight": "Build up from a+b=7 and ab=17: first a²+b², then a⁴+b⁴=(a²+b²)²−2(ab)².",
    "check": "a²+b²=15 and a⁴+b⁴=225−578=−353; a negative value is possible because the roots are not real.",
    "diagnostic": {
      "question": "Which step in computing a⁴+b⁴ needs practice?",
      "choices": {
        "concept": {
          "label": "Sum and product of roots",
          "task": "Read a+b and ab from x²−7x+17.",
          "card": "vietas-quadratic"
        },
        "starting": {
          "label": "Building power sums",
          "task": "Express a²+b² in terms of a+b and ab."
        },
        "recognition": {
          "label": "The second squaring",
          "task": "Express a⁴+b⁴ in terms of a²+b² and ab."
        },
        "carelessness": {
          "label": "Arithmetic",
          "task": "Compute 15² and 2·17²."
        },
        "timing": {
          "label": "Using the quadratic formula",
          "task": "Avoid the complex roots; work with a+b and ab only."
        },
        "connect": {
          "label": "Newton's sums",
          "task": "Use p_k=7p_{k−1}−17p_{k−2} to reach p₄.",
          "card": "newtons-sums"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Recompute with Newton's sums: p₁=7, p₂=15, p₃=−14, p₄=−353."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-general-24": {
    "practiceCard": "euler-distance-theorem",
    "insight": "In any triangle OI²=R²−2Rr. For a right triangle, R is half the hypotenuse and r=(a+b−c)/2.",
    "check": "R=1 and r≈0.366, so 1−2·0.366≈0.268=2−√3.",
    "diagnostic": {
      "question": "Which step in finding the distance needs practice?",
      "choices": {
        "concept": {
          "label": "Euler's distance formula",
          "task": "Use OI²=R²−2Rr.",
          "card": "euler-distance-theorem"
        },
        "starting": {
          "label": "The side lengths",
          "task": "Find the legs of a 30-60-90 triangle with hypotenuse 2."
        },
        "recognition": {
          "label": "Inradius of a right triangle",
          "task": "Compute r=(a+b−c)/2.",
          "card": "right-triangle-inradius"
        },
        "carelessness": {
          "label": "Circumradius",
          "task": "Use that the circumcenter of a right triangle is the midpoint of its hypotenuse."
        },
        "timing": {
          "label": "Coordinates",
          "task": "Euler's formula avoids placing both centers."
        },
        "connect": {
          "label": "Square versus distance",
          "task": "Give the square of the distance, as asked."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Place the triangle in coordinates and compute |OI|² directly."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2014-smt-algebra-1": {
    "practiceCard": "work-rates",
    "insight": "The first half takes the pair 10 hours. Alice then needs 20 hours for the second half alone, so her rate is half the pair's rate, and Bob's rate is the other half.",
    "check": "With both rates 1/40, the pair paints 1/20 of the house per hour, so 20 hours for the whole house.",
    "diagnostic": {
      "question": "Which step in finding Bob's time needs practice?",
      "choices": {
        "concept": {
          "label": "Combining work rates",
          "task": "Write each painter's rate in houses per hour and add the rates for joint work.",
          "card": "work-rates"
        },
        "starting": {
          "label": "Setting up the second plan",
          "task": "Split the 30 hours into the time the pair works and the time Alice works alone."
        },
        "recognition": {
          "label": "Seeing the halves",
          "task": "Note that the pair reaches the halfway point after 10 hours in both plans."
        },
        "carelessness": {
          "label": "Rate versus time",
          "task": "Invert Bob's rate 1/40 to get his time, not the other way round."
        },
        "timing": {
          "label": "Solving two equations",
          "task": "Use halves of the house directly instead of solving a system in a and b."
        },
        "connect": {
          "label": "Subtracting Alice's share",
          "task": "Find Alice's share of the first half, then subtract it to find Bob's."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that rates 1/40 and 1/40 give 20 hours together and 30 hours when Bob stops halfway."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2014-smt-algebra-2": {
    "practiceCard": "binomial-theorem",
    "insight": "The coefficients 1, 6, 15, 20, 15, 6 are a row of Pascal's triangle. The sum is (9+1)⁶ without its constant term 1.",
    "check": "(9+1)⁶=1,000,000, and removing the term 1 leaves 999,999.",
    "diagnostic": {
      "question": "Which step in evaluating the sum needs practice?",
      "choices": {
        "concept": {
          "label": "The binomial theorem",
          "task": "Expand (x+1)⁶ and compare its coefficients with those in the sum.",
          "card": "binomial-theorem"
        },
        "starting": {
          "label": "Spotting a pattern",
          "task": "Write the coefficients 1, 6, 15, 20, 15, 6 in a row and look for where they come from."
        },
        "recognition": {
          "label": "Recognizing Pascal's triangle",
          "task": "Compare the coefficients with row 6 of Pascal's triangle."
        },
        "carelessness": {
          "label": "The missing term",
          "task": "Find which term of (9+1)⁶ is absent from the sum."
        },
        "timing": {
          "label": "Computing powers of 9",
          "task": "Use the binomial theorem instead of computing 9⁶, 9⁵ and so on."
        },
        "connect": {
          "label": "Matching powers and coefficients",
          "task": "Check that the coefficient 6 goes with 9⁵ and with 9¹."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Add the six terms directly and compare with 10⁶−1."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2014-smt-algebra-3": {
    "practiceCard": "vietas-quadratic",
    "insight": "Regroup the expression as (x₃+x₄)−(x₁+x₂). Each bracket is the sum of the roots of one quadratic.",
    "check": "The sums of the roots are 1 and 2, so the answer is 2−1=1.",
    "diagnostic": {
      "question": "Which step in evaluating the expression needs practice?",
      "choices": {
        "concept": {
          "label": "Sum of the roots",
          "task": "Write the sum of the roots of x²+bx+c in terms of b.",
          "card": "vietas-quadratic"
        },
        "starting": {
          "label": "Regrouping the terms",
          "task": "Rearrange (x₄−x₂)+(x₃−x₁) so that roots of the same quadratic are together."
        },
        "recognition": {
          "label": "Ignoring the ordering",
          "task": "Explain why the conditions x₁<x₂ and x₃<x₄ do not affect the answer."
        },
        "carelessness": {
          "label": "Signs in Vieta's formulas",
          "task": "Check that x²−x−2014 has root sum +1, not −1."
        },
        "timing": {
          "label": "Using the quadratic formula",
          "task": "Avoid computing √8057 and √2015; Vieta's formulas give the sums."
        },
        "connect": {
          "label": "Pairing differences",
          "task": "Rewrite the sum of two differences as a difference of two sums."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Approximate the four roots and check that the expression is close to 1."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2014-smt-geometry-2": {
    "practiceCard": "equal-chords-arcs",
    "insight": "B is the midpoint of arc AC, so BC=AB=5. The circle is the circumcircle of a triangle with sides 5, 5 and 7.",
    "check": "R=25/√51≈3.50 exceeds half of 7, as it must for a chord of length 7.",
    "diagnostic": {
      "question": "Which step in finding the circle's area needs practice?",
      "choices": {
        "concept": {
          "label": "Equal arcs and equal chords",
          "task": "Explain why equal arcs of one circle have equal chords.",
          "card": "equal-chords-arcs"
        },
        "starting": {
          "label": "Placing B",
          "task": "Decide where B lies relative to arc AC when arc AC is twice arc AB."
        },
        "recognition": {
          "label": "Finding the third side",
          "task": "Use the arc condition to find BC before doing any computation."
        },
        "carelessness": {
          "label": "The circumradius formula",
          "task": "Compute R=abc/(4K) for the triangle with sides 5, 5 and 7.",
          "card": "circumradius-area"
        },
        "timing": {
          "label": "Working with central angles",
          "task": "Replace the angle equations by the isosceles triangle with sides 5, 5, 7."
        },
        "connect": {
          "label": "The height of the triangle",
          "task": "Find the height of the 5-5-7 triangle with the Pythagorean theorem.",
          "card": "pythagorean-theorem"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that a chord of length 7 fits in your circle and that the 5-5-7 triangle's vertices lie on it."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2014-smt-advanced-2": {
    "practiceCard": "primes-6k",
    "insight": "A prime above 3 is 6k±1, so p²−1=12k(3k±1), and k(3k±1) is even. The case p=5 gives exactly 24.",
    "check": "p=5, 7 and 11 give 24, 48 and 120, whose greatest common divisor is 24.",
    "diagnostic": {
      "question": "Which step in finding the divisor needs practice?",
      "choices": {
        "concept": {
          "label": "Primes of the form 6k±1",
          "task": "Explain why every prime greater than 3 is one more or one less than a multiple of 6.",
          "card": "primes-6k"
        },
        "starting": {
          "label": "Using a small case",
          "task": "Compute p²−1 for p=5 to bound the answer."
        },
        "recognition": {
          "label": "Factoring p²−1",
          "task": "Write p²−1=(p−1)(p+1) and look at three consecutive integers p−1, p, p+1."
        },
        "carelessness": {
          "label": "Counting the factors of 2",
          "task": "Show that one of p−1 and p+1 is divisible by 4."
        },
        "timing": {
          "label": "Testing many primes",
          "task": "Prove divisibility by 24 once instead of testing primes one by one."
        },
        "connect": {
          "label": "Squares modulo 8 and 3",
          "task": "Use that odd squares are 1 mod 8 and squares of non-multiples of 3 are 1 mod 3.",
          "card": "squares-mod-small"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check p=5 and p=7 and take the greatest common divisor."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2014-smt-general-1": {
    "practiceCard": "quadratic-formula",
    "insight": "Six more than five times x is 5x+6, so x²=5x+6. Factor the quadratic and keep the positive root.",
    "check": "6²=36 and 5·6+6=36.",
    "diagnostic": {
      "question": "Which step in finding the integer needs practice?",
      "choices": {
        "concept": {
          "label": "Solving a quadratic",
          "task": "Solve x²−5x−6=0 by factoring or with the quadratic formula.",
          "card": "quadratic-formula"
        },
        "starting": {
          "label": "Translating the sentence",
          "task": "Write 'six more than five times itself' as an expression in x."
        },
        "recognition": {
          "label": "Choosing the root",
          "task": "Discard the negative root because the integer is positive."
        },
        "carelessness": {
          "label": "Factoring signs",
          "task": "Check which factorization of −6 gives the middle coefficient −5."
        },
        "timing": {
          "label": "Guessing and checking",
          "task": "Write the equation first; guessing works here but does not scale."
        },
        "connect": {
          "label": "Reading 'more than'",
          "task": "Check whether the equation is x²=5x+6 or 5x=x²+6."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Substitute your integer into both sides of x²=5x+6."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2014-smt-general-2": {
    "practiceCard": "break-even-plans",
    "insight": "Write both times for n floors in seconds: 20n for the stairs and 180+3n for the elevator. The elevator wins once 17n exceeds 180.",
    "check": "At 11 floors the elevator takes 213 s and the stairs 220 s; at 10 floors the stairs win, 200 s to 210 s.",
    "diagnostic": {
      "question": "Which step in comparing the two plans needs practice?",
      "choices": {
        "concept": {
          "label": "Comparing two linear plans",
          "task": "Write each plan's time as a linear function of n and find where they cross.",
          "card": "break-even-plans"
        },
        "starting": {
          "label": "Setting up the times",
          "task": "Write the time for each option in seconds for n floors."
        },
        "recognition": {
          "label": "Converting units",
          "task": "Convert the 3-minute wait to 180 seconds before comparing."
        },
        "carelessness": {
          "label": "Rounding the crossing point",
          "task": "Decide whether 180/17≈10.6 rounds up or down for a strict inequality."
        },
        "timing": {
          "label": "Testing floor counts",
          "task": "Solve the inequality once instead of testing each number of floors."
        },
        "connect": {
          "label": "Strict versus non-strict",
          "task": "Check whether the elevator must be strictly faster."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Compute both times at your answer and at one floor fewer."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2014-smt-general-4": {
    "practiceCard": "clock-angle",
    "insight": "The minute hand is at 240°. The hour hand is at 90° plus 0.5° for each of the 40 minutes, so at 110°.",
    "check": "|30·3−5.5·40|=|90−220|=130, which is under 180, so it is the smaller angle.",
    "diagnostic": {
      "question": "Which step in finding the angle needs practice?",
      "choices": {
        "concept": {
          "label": "Positions of the hands",
          "task": "Find each hand's angle from 12 at h hours and m minutes.",
          "card": "clock-angle"
        },
        "starting": {
          "label": "Starting the computation",
          "task": "Measure both hands' positions from 12 o'clock in degrees."
        },
        "recognition": {
          "label": "The hour hand moves",
          "task": "Account for the hour hand's movement during the 40 minutes."
        },
        "carelessness": {
          "label": "Degrees per minute",
          "task": "Use 6° per minute for the minute hand and 0.5° per minute for the hour hand."
        },
        "timing": {
          "label": "Counting tick marks",
          "task": "Use the formula instead of counting minute marks between the hands."
        },
        "connect": {
          "label": "The smaller angle",
          "task": "If the difference exceeds 180°, subtract it from 360°."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check with |30h−5.5m| for h=3 and m=40."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2014-smt-general-5": {
    "practiceCard": "divisibility-rules",
    "insight": "A permutation can put any digit last, so every digit must be odd and not 5. Only numbers made of 1, 3, 7 and 9 can work.",
    "check": "113, 131 and 311 are prime; 111=3·37 is not.",
    "diagnostic": {
      "question": "Which step in finding the number needs practice?",
      "choices": {
        "concept": {
          "label": "Last digits of primes",
          "task": "Explain why a prime greater than 5 cannot end in 0, 2, 4, 5, 6 or 8.",
          "card": "divisibility-rules"
        },
        "starting": {
          "label": "Restricting the digits",
          "task": "Use the fact that any digit can be moved to the end."
        },
        "recognition": {
          "label": "Listing candidates in order",
          "task": "List the numbers above 100 made only of 1, 3, 7 and 9, in increasing order.",
          "card": "casework-method"
        },
        "carelessness": {
          "label": "Testing primality",
          "task": "Check 111, 113, 131 and 311 for small prime factors."
        },
        "timing": {
          "label": "Checking every number above 100",
          "task": "Restrict the digits first; most numbers above 100 are ruled out at once."
        },
        "connect": {
          "label": "Repeated digits",
          "task": "Remember that 113 has only three distinct permutations."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check every permutation of your number for primality."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2014-smt-general-6": {
    "practiceCard": "percent-change",
    "insight": "Increasing by 300% multiplies by 4, not 3. Decreasing by 75% multiplies by 1/4. The two factors cancel.",
    "check": "4·(1/4)=1, so the salary returns to its starting value.",
    "diagnostic": {
      "question": "Which step in finding the salary needs practice?",
      "choices": {
        "concept": {
          "label": "Percent change as a multiplier",
          "task": "Convert an increase of p% to the factor 1+p/100 and a decrease to 1−p/100.",
          "card": "percent-change"
        },
        "starting": {
          "label": "Setting up the two years",
          "task": "Apply the two changes one after the other to the starting salary."
        },
        "recognition": {
          "label": "Seeing the factors cancel",
          "task": "Multiply the two factors before touching the salary."
        },
        "carelessness": {
          "label": "Increase by 300%",
          "task": "Check whether a 300% increase multiplies by 3 or by 4."
        },
        "timing": {
          "label": "Multiplying large numbers",
          "task": "Combine the factors first so that no large multiplication is needed."
        },
        "connect": {
          "label": "Order of the changes",
          "task": "Explain why the order of the two changes does not matter."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Apply the two factors to 100 dollars and see where it ends."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2014-smt-general-7": {
    "practiceCard": "trapezoid-parallelogram-areas",
    "insight": "The area gives the height 12. In an isosceles trapezoid each leg spans half the difference of the bases horizontally, here 5.",
    "check": "A 5-12-13 right triangle: 25+144=169.",
    "diagnostic": {
      "question": "Which step in finding BC needs practice?",
      "choices": {
        "concept": {
          "label": "Trapezoid area",
          "task": "Write the area of a trapezoid with bases 10 and 20 and height h.",
          "card": "trapezoid-parallelogram-areas"
        },
        "starting": {
          "label": "Drawing the heights",
          "task": "Drop perpendiculars from the short base to the long base and label the pieces."
        },
        "recognition": {
          "label": "The overhang",
          "task": "Explain why each end piece has length (20−10)/2."
        },
        "carelessness": {
          "label": "Right triangle",
          "task": "Apply the Pythagorean theorem with legs 5 and 12.",
          "card": "pythagorean-theorem"
        },
        "timing": {
          "label": "Coordinates",
          "task": "Use the height and the overhang directly instead of placing coordinates."
        },
        "connect": {
          "label": "Averaging the bases",
          "task": "Check that the area formula uses the average of the bases, 15."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that a trapezoid with height 12 and legs 13 has area 180."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2014-smt-general-8": {
    "practiceCard": "basic-probability",
    "insight": "Count sets: choose one of the two socks of each colour, 2·2·2=8 ways, out of C(6,3)=20 sets of three socks.",
    "check": "Sequentially: 4/5 for the second sock and 2/4 for the third give 2/5.",
    "diagnostic": {
      "question": "Which step in finding the probability needs practice?",
      "choices": {
        "concept": {
          "label": "Equally likely outcomes",
          "task": "Count the favourable sets and all sets of three socks.",
          "card": "basic-probability"
        },
        "starting": {
          "label": "Choosing a method",
          "task": "Decide whether to count sets or to multiply probabilities for draws in order."
        },
        "recognition": {
          "label": "Counting one of each colour",
          "task": "Count the ways to take one red, one blue and one green sock.",
          "card": "permutations-combinations"
        },
        "carelessness": {
          "label": "Remaining socks",
          "task": "After the first sock, count how many of the 5 remaining have a new colour."
        },
        "timing": {
          "label": "Listing all outcomes",
          "task": "Count with C(6,3) and 2³ instead of listing all 20 sets."
        },
        "connect": {
          "label": "Socks of the same colour",
          "task": "Treat the two socks of one colour as different socks."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Compute the probability both by counting sets and by drawing in order."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2014-smt-general-9": {
    "practiceCard": "number-of-divisors",
    "insight": "Six divisors means the exponents plus one multiply to 6: either p⁵ or p²q. Give the larger exponent to the smaller prime.",
    "check": "12 has divisors 1, 2, 3, 4, 6, 12; no smaller number has six.",
    "diagnostic": {
      "question": "Which step in finding the integer needs practice?",
      "choices": {
        "concept": {
          "label": "Counting divisors",
          "task": "Find the number of divisors of p^a·q^b from the exponents.",
          "card": "number-of-divisors"
        },
        "starting": {
          "label": "Factoring 6",
          "task": "List the ways to write 6 as a product of integers greater than 1."
        },
        "recognition": {
          "label": "The two shapes",
          "task": "Turn each factorization of 6 into a shape p⁵ or p²q."
        },
        "carelessness": {
          "label": "Choosing the primes",
          "task": "Give the exponent 2 to the prime 2 rather than to 3."
        },
        "timing": {
          "label": "Counting divisors of each number",
          "task": "Use the shapes instead of counting divisors of 1, 2, 3, … in turn."
        },
        "connect": {
          "label": "Comparing candidates",
          "task": "Compare 2⁵=32 with 2²·3=12."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "List the divisors of your number and count them."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2014-smt-general-11": {
    "practiceCard": "conditional-probability",
    "insight": "Restrict to games that did not tie: wins and losses have probabilities 1/3 and 1/6, so a win is twice as likely as a loss.",
    "check": "Wins and losses in the ratio 2:1 give 2/3.",
    "diagnostic": {
      "question": "Which step in finding the probability needs practice?",
      "choices": {
        "concept": {
          "label": "Conditional probability",
          "task": "Write P(win | not tie) as a quotient of two probabilities.",
          "card": "conditional-probability"
        },
        "starting": {
          "label": "Identifying the condition",
          "task": "Decide which outcomes remain once ties are excluded."
        },
        "recognition": {
          "label": "Restricting the sample space",
          "task": "Compare the probabilities of a win and a loss among non-ties."
        },
        "carelessness": {
          "label": "Adding the denominator",
          "task": "Add 1/3 and 1/6 to get 1/2."
        },
        "timing": {
          "label": "Using a tree diagram",
          "task": "Use the formula directly; only two given numbers are needed."
        },
        "connect": {
          "label": "Which probability is which",
          "task": "Check that the tie probability 1/2 is excluded, not included."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that your answer and the conditional probability of a loss add to 1."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2014-smt-general-12": {
    "practiceCard": "geometric-series",
    "insight": "The sum of an infinite geometric series is a/(1−r). A sum smaller than the first term forces a negative ratio.",
    "check": "12−4+4/3−… has sum 12/(4/3)=9.",
    "diagnostic": {
      "question": "Which step in finding the ratio needs practice?",
      "choices": {
        "concept": {
          "label": "Infinite geometric sums",
          "task": "Write the sum of an infinite geometric series with first term a and ratio r.",
          "card": "geometric-series"
        },
        "starting": {
          "label": "Setting up the equation",
          "task": "Set 12/(1−r) equal to 9 and solve for r."
        },
        "recognition": {
          "label": "Expecting a negative ratio",
          "task": "Explain why the sum 9 being less than 12 means r is negative."
        },
        "carelessness": {
          "label": "Solving for r",
          "task": "Check the algebra from 1−r=4/3 to r=−1/3."
        },
        "timing": {
          "label": "Adding terms",
          "task": "Use the formula instead of adding terms until the sum settles."
        },
        "connect": {
          "label": "Convergence",
          "task": "Check that |r|<1 so the formula applies."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Add the first few terms 12, −4, 4/3 and watch the partial sums approach 9."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2014-smt-general-13": {
    "practiceCard": "number-of-divisors",
    "insight": "Exactly one divisor besides 1 and p means three divisors in all, and only squares of primes have three divisors.",
    "check": "4, 9 and 25 have divisors {1,2,4}, {1,3,9} and {1,5,25}.",
    "diagnostic": {
      "question": "Which step in finding the sum needs practice?",
      "choices": {
        "concept": {
          "label": "Counting divisors",
          "task": "Show that a number with exactly three divisors is the square of a prime.",
          "card": "number-of-divisors"
        },
        "starting": {
          "label": "Translating the definition",
          "task": "Count the divisors of an almost prime, including 1 and itself."
        },
        "recognition": {
          "label": "Seeing prime squares",
          "task": "Check small numbers with three divisors and look for a pattern."
        },
        "carelessness": {
          "label": "Skipping candidates",
          "task": "Check that 16 and 36 have more than three divisors."
        },
        "timing": {
          "label": "Testing every number",
          "task": "Use the prime-square description to list candidates directly."
        },
        "connect": {
          "label": "The three smallest",
          "task": "List the squares of the three smallest primes."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "List the divisors of each of your three numbers."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2014-smt-general-14": {
    "practiceCard": "permutations-combinations",
    "insight": "An increasing pair of digits is just a 2-element subset. Fix the bottom digit c, then count subsets of the digits above c.",
    "check": "c=1 occurs once with C(8,2)=28, and c=0 occurs twice with C(9,2)=36: 28+72=100.",
    "diagnostic": {
      "question": "Which step in counting the valley numbers needs practice?",
      "choices": {
        "concept": {
          "label": "Increasing strings as subsets",
          "task": "Explain why the number of increasing pairs from k digits is C(k,2).",
          "card": "permutations-combinations"
        },
        "starting": {
          "label": "Splitting by the bottom digit",
          "task": "Organize the count by the value of c."
        },
        "recognition": {
          "label": "The descending part",
          "task": "List the pairs (b,c) with 3>b>c."
        },
        "carelessness": {
          "label": "Digits above c",
          "task": "Count the digits strictly greater than c that d and e can use."
        },
        "timing": {
          "label": "Listing every number",
          "task": "Count each case with a binomial coefficient instead of listing numbers."
        },
        "connect": {
          "label": "Counting the cases twice",
          "task": "Notice that c=0 occurs for two values of b."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "List the three cases for (b,c) and add their counts."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2014-smt-general-15": {
    "practiceCard": "polygon-angle-sums",
    "insight": "Each base angle of an outer triangle is the exterior angle of the polygon, 360°/2014=180°/1007. The apex takes the rest of 180°.",
    "check": "Two base angles of 180/1007 and an apex of 180900/1007 add to 181260/1007=180.",
    "diagnostic": {
      "question": "Which step in finding the angle needs practice?",
      "choices": {
        "concept": {
          "label": "Interior and exterior angles",
          "task": "Find the exterior angle of a regular n-gon and relate it to the interior angle.",
          "card": "polygon-angle-sums"
        },
        "starting": {
          "label": "Drawing one triangle",
          "task": "Extend two adjacent sides beyond one edge and mark the angles at the edge's ends."
        },
        "recognition": {
          "label": "Base angles",
          "task": "Explain why each base angle equals the polygon's exterior angle."
        },
        "carelessness": {
          "label": "Fractions of 180°",
          "task": "Simplify 360/2014 to 180/1007 before subtracting."
        },
        "timing": {
          "label": "Computing the interior angle first",
          "task": "Use the exterior angle 360°/2014 directly."
        },
        "connect": {
          "label": "The isosceles triangle",
          "task": "Use the triangle's angle sum with two equal base angles.",
          "card": "isosceles-triangle"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that your three angles add to 180°."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2014-smt-general-16": {
    "practiceCard": "calendar-problems",
    "insight": "The rule repeats every 400 years, so average over one cycle. Count the leap years by adding and removing multiples of 4, 100 and 400.",
    "check": "146,097 days in 400 years; 146,097−400·365=97.",
    "diagnostic": {
      "question": "Which step in finding the average needs practice?",
      "choices": {
        "concept": {
          "label": "Calendar cycles",
          "task": "Find the length of the cycle after which the leap-year rule repeats.",
          "card": "calendar-problems"
        },
        "starting": {
          "label": "Averaging over a cycle",
          "task": "Explain why the average over all years equals the average over one 400-year cycle."
        },
        "recognition": {
          "label": "Seeing the corrections",
          "task": "Separate the rule into the multiples of 4, the exceptions at 100, and the exceptions at 400."
        },
        "carelessness": {
          "label": "Counting leap years",
          "task": "Count 100−4+1 leap years in 400 years.",
          "card": "inclusion-exclusion"
        },
        "timing": {
          "label": "Listing years",
          "task": "Count multiples instead of listing leap years."
        },
        "connect": {
          "label": "Writing a mixed number",
          "task": "Write 365+97/400 as the mixed number 365 97/400."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that 400 years contain 146,097 days."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2014-smt-general-19": {
    "practiceCard": "digit-manipulation",
    "insight": "With x=10a+b, the sum x+x′ is 11(a+b). For a square, 11 must divide a+b, so a+b=11.",
    "check": "29+92=121=11², and the eight numbers 29, 38, …, 92 all give 121.",
    "diagnostic": {
      "question": "Which step in counting the numbers needs practice?",
      "choices": {
        "concept": {
          "label": "Writing numbers with digits",
          "task": "Write x and x′ in terms of the digits a and b and add them.",
          "card": "digit-manipulation"
        },
        "starting": {
          "label": "Setting up the digits",
          "task": "Name the tens digit a and the units digit b of x."
        },
        "recognition": {
          "label": "Using the factor 11",
          "task": "Explain why 11(a+b) is a square only if 11 divides a+b."
        },
        "carelessness": {
          "label": "The range of a+b",
          "task": "Find the possible values of a+b for a two-digit number."
        },
        "timing": {
          "label": "Checking all 90 numbers",
          "task": "Use the factor 11 to avoid testing each number."
        },
        "connect": {
          "label": "Counting the pairs",
          "task": "Count the digit pairs with a+b=11 and a, b at most 9."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "List your numbers and add each one to its reversal."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2014-smt-general-21": {
    "practiceCard": "symmetry-probability",
    "insight": "Changing each face v to 5−v turns total s into 20−s, so totals above and below 10 are equally likely. Only the total 10 needs counting.",
    "check": "44 dice have total 10, so (256−44)/2=106 have a total above 10, and 106/256=53/128.",
    "diagnostic": {
      "question": "Which step in finding the probability needs practice?",
      "choices": {
        "concept": {
          "label": "Probability by symmetry",
          "task": "Show that the totals s and 20−s are equally likely.",
          "card": "symmetry-probability"
        },
        "starting": {
          "label": "Starting the count",
          "task": "Decide whether to count totals above 10 directly or to use a symmetry."
        },
        "recognition": {
          "label": "Finding the symmetry",
          "task": "Find a change of face values that reverses the order of the totals."
        },
        "carelessness": {
          "label": "Counting arrangements",
          "task": "Count the orderings of each multiset with total 10, such as 4!/3!=4 for {2,2,2,4}.",
          "card": "casework-method"
        },
        "timing": {
          "label": "Counting all totals",
          "task": "Count only the total 10 and use the symmetry for the rest."
        },
        "connect": {
          "label": "Listing the multisets",
          "task": "List all multisets of four values from 1 to 4 with sum 10."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that the counts of the five multisets add to 44."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-algebra-10": {
    "practiceCard": "roots-of-unity",
    "insight": "The exponents 1, 3, 4, 9, 10, 12 are the squares mod 13. The sum over them and the sum over the non-squares add to −1 and multiply to −3, so each is a root of t²+t−3.",
    "check": "(−1+√13)/2≈1.303 and (−1−√13)/2≈−2.303 add to −1 and multiply to −3; z=1 gives 6.",
    "diagnostic": {
      "question": "Which step in finding the values needs practice?",
      "choices": {
        "concept": {
          "label": "Sums of roots of unity",
          "task": "Show that the twelve powers z, …, z¹² of a primitive 13th root of unity add to −1.",
          "card": "roots-of-unity"
        },
        "starting": {
          "label": "Starting the computation",
          "task": "Compute ω² or ω·ω′ and reduce exponents mod 13."
        },
        "recognition": {
          "label": "Seeing the squares mod 13",
          "task": "List the squares of 1 to 6 mod 13 and compare them with the exponents."
        },
        "carelessness": {
          "label": "A quadratic from sum and product",
          "task": "Form the quadratic with roots ω and ω′ from their sum and product.",
          "card": "vietas-quadratic"
        },
        "timing": {
          "label": "Computing with cosines",
          "task": "Avoid trigonometric sums; the sum and product relations finish the problem."
        },
        "connect": {
          "label": "The case z=1",
          "task": "Remember that z=1 also satisfies z¹³=1 and gives the value 6."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Evaluate the sum numerically for z=e^{2πi/13} and z=e^{4πi/13}."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-geometry-10": {
    "practiceCard": "rotation-90",
    "insight": "Each square vertex is a side vertex plus a quarter turn of a side vector. Subtracting L, the vectors LK and LJ are half of BC and AB turned by the same quarter turn.",
    "check": "LK=10, LJ=8 and sin B=(2·5√1023)/(16·20), so the area is ½·10·8·sin B=5√1023/4.",
    "diagnostic": {
      "question": "Which step in finding the area needs practice?",
      "choices": {
        "concept": {
          "label": "Rotating a vector by 90°",
          "task": "Write the vertices D and E of the square on AC using a quarter turn of C−A.",
          "card": "rotation-90"
        },
        "starting": {
          "label": "Choosing coordinates or vectors",
          "task": "Express D, E, G and H in terms of A, B, C and one rotation."
        },
        "recognition": {
          "label": "Seeing the rotated sides",
          "task": "Simplify K−L and J−L and compare them with C−B and B−A."
        },
        "carelessness": {
          "label": "The angle between LK and LJ",
          "task": "Explain why the angle KLJ is supplementary to angle B.",
          "card": "trig-area"
        },
        "timing": {
          "label": "Coordinates for every point",
          "task": "Use vectors with a single rotation instead of computing all six square vertices."
        },
        "connect": {
          "label": "Heron's formula",
          "task": "Compute the area of the triangle with sides 16, 20 and 26.",
          "card": "herons-formula"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check numerically with A=(0,0), C=(26,0) and B placed so that AB=16 and BC=20."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-advanced-8": {
    "practiceCard": "monovariant",
    "insight": "62 mutual enemies need ⌈62/4⌉=16 groups. With 16 groups, a cow with 4 or more enemies in her group can always move to a group with at most 3, and each move lowers the number of enemy pairs inside groups.",
    "check": "16·4=64 exceeds 61, so some group always holds at most 3 of a cow's enemies; 15·4=60 is less than 62.",
    "diagnostic": {
      "question": "Which step in finding G needs practice?",
      "choices": {
        "concept": {
          "label": "A quantity that decreases",
          "task": "Show that moving the cow lowers the number of enemy pairs within groups.",
          "card": "monovariant"
        },
        "starting": {
          "label": "Finding the worst case",
          "task": "Find a set of cows whose mutual enmity forces many groups."
        },
        "recognition": {
          "label": "The lower bound",
          "task": "Use 62 mutual enemies to show that 15 groups are not enough.",
          "card": "pigeonhole"
        },
        "carelessness": {
          "label": "Counting enemies across groups",
          "task": "Show that a cow with at most 61 enemies has at most 3 in some group when there are 16 groups."
        },
        "timing": {
          "label": "Building a grouping directly",
          "task": "Start from any grouping and improve it rather than constructing one."
        },
        "connect": {
          "label": "Why the moves stop",
          "task": "Explain why the process cannot continue forever."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check both bounds: 62 mutual enemies with 15 groups, and the counting step with 16 groups."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-advanced-9": {
    "practiceCard": "bezouts-identity",
    "insight": "Times you can measure are built from 16 and 7 by adding and subtracting, and 7·7−3·16=1. The cheap route makes small leftovers (2, then 5) and reuses them.",
    "check": "16−7−7=2, then 7−2=5 twice, then 7−5=2 twice, then 5−2−2=1: one big and six small candles, 58 cents.",
    "diagnostic": {
      "question": "Which step in finding the cheapest set needs practice?",
      "choices": {
        "concept": {
          "label": "Combining 16 and 7 to make 1",
          "task": "Find integers x and y with 7x+16y=1 and read each step as burning candles side by side.",
          "card": "bezouts-identity"
        },
        "starting": {
          "label": "Starting the schedule",
          "task": "Burn a big candle beside small candles and see what remains."
        },
        "recognition": {
          "label": "Reusing leftovers",
          "task": "Use a short leftover candle as a timer to cut other candles."
        },
        "carelessness": {
          "label": "Counting the candles",
          "task": "Recount how many small candles each stage uses."
        },
        "timing": {
          "label": "Trying every schedule",
          "task": "Build the leftovers 2 and 5 first, then aim for 1."
        },
        "connect": {
          "label": "Proving nothing cheaper works",
          "task": "List the sets under 58 cents and show none can isolate one minute."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Trace your schedule minute by minute and check every candle's remaining time."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-advanced-10": {
    "practiceCard": "crt",
    "insight": "N/b is a perfect b-th power exactly when every exponent v_p(N)−v_p(b) is a multiple of b. So for each prime the exponent of N must satisfy three congruences, which are solvable when they agree pairwise.",
    "check": "632 values of b are coprime to 2, 3 and 17, and 20 more have the form 2m² with m coprime to 3 and 17, m≤31.",
    "diagnostic": {
      "question": "Which step in counting the b needs practice?",
      "choices": {
        "concept": {
          "label": "Congruences with common factors",
          "task": "State when x≡a (mod m) and x≡c (mod n) have a common solution if m and n share a factor.",
          "card": "crt"
        },
        "starting": {
          "label": "Perfect powers and exponents",
          "task": "Write 'N/b is a perfect b-th power' as a condition on v_p(N) for every prime p.",
          "card": "p-adic-valuation"
        },
        "recognition": {
          "label": "Seeing the compatibility conditions",
          "task": "Compare the congruences mod 17, mod 18 and mod b for one prime at a time."
        },
        "carelessness": {
          "label": "Counting the coprime b",
          "task": "Count b≤2013 coprime to 2, 3 and 17 by inclusion–exclusion."
        },
        "timing": {
          "label": "Searching for N",
          "task": "Decide existence prime by prime instead of looking for N itself."
        },
        "connect": {
          "label": "The even case",
          "task": "Show that an even b coprime to 3 and 17 works exactly when b=2m²."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check small cases such as b=1, 2, 5, 8 and 9 against the conditions."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-bmt-discrete-math-4": {
    "practiceCard": "inclusion-exclusion",
    "insight": "Generate all eight digits first. Mark the five possible starting positions and test which pairs can occur in the same string.",
    "check": "Compare the word’s proper prefixes with its proper suffixes. The only compatible pair of windows consists of two disjoint copies.",
    "diagnostic": {
      "question": "Which part of the stopping probability needs practice?",
      "choices": {
        "concept": {
          "label": "Replacing the stopping rule",
          "task": "Imagine continuing the digit generator after a hit. State the equivalent event in the first eight digits."
        },
        "starting": {
          "label": "Counting possible starts",
          "task": "List the first and last positions at which a four-digit word can start in an eight-digit string."
        },
        "recognition": {
          "label": "Testing overlapping windows",
          "task": "Compare proper prefixes of 2018 with suffixes of equal length and rule out starts one to three positions apart."
        },
        "carelessness": {
          "label": "Handling the repeated event",
          "task": "Write the unique eight-digit string counted twice and compute its probability.",
          "card": "inclusion-exclusion"
        },
        "timing": {
          "label": "Avoiding a long recurrence",
          "task": "Use the five occurrence events and identify their nonempty intersections before counting."
        },
        "connect": {
          "label": "Checking the denominator",
          "task": "Express the one-window and two-window probabilities using the same eight-digit sample space."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Compare the probability of stopping at digits four through seven with the probability of first stopping at digit eight."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2021-bmt-discrete-math-10": {
    "practiceCard": "turans-theorem",
    "insight": "To justify counting bipartitions, first bound the edges around a shortest odd cycle. Then ask what happens if there is more than one component.",
    "check": "Only an equal-size bipartition needs division by two. Check the number of edges to delete in each size split.",
    "diagnostic": {
      "question": "Which part of counting the triangle-free graphs needs practice?",
      "choices": {
        "concept": {
          "label": "Ruling out an odd cycle",
          "task": "Take a shortest odd cycle. Show it has no chord and that an outside vertex cannot touch consecutive cycle vertices."
        },
        "starting": {
          "label": "Bounding the graph outside the cycle",
          "task": "Use Mantel’s bound on the remaining vertices and add the cycle edges and edges across the two sets.",
          "card": "turans-theorem"
        },
        "recognition": {
          "label": "Proving the partition is unique",
          "task": "Bound edges across separate components and explain why a connected bipartite graph has just two swapped colorings."
        },
        "carelessness": {
          "label": "Avoiding duplicate label counts",
          "task": "Compare choosing four of ten vertices with choosing five of ten. Identify exactly when swapping the sides repeats a choice."
        },
        "timing": {
          "label": "Counting missing edges",
          "task": "In the complete bipartite graph for each allowed split, choose the two or three edges that must be omitted.",
          "card": "permutations-combinations"
        },
        "connect": {
          "label": "Testing all admissible side sizes",
          "task": "Use the side-size product to rule out every split smaller than 4+6 on its smaller side."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that your count includes every connected 5+5 and 4+6 graph exactly once before dividing by nine factorial."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2021-bmt-discrete-math-9": {
    "practiceCard": "wilsons-theorem",
    "insight": "Multiply by the common factorial before reducing modulo the prime. Compare each remaining factorial product with (p−1)!.",
    "check": "At k=1 the term is (p−1)! and must be −1 modulo p. This fixes the alternating sign for every index.",
    "diagnostic": {
      "question": "Which step in reducing the factorial numerator needs practice?",
      "choices": {
        "concept": {
          "label": "Clearing the denominators",
          "task": "Write the reciprocal binomial coefficient as a factorial fraction and multiply by p! over the integers."
        },
        "starting": {
          "label": "Choosing the Wilson product",
          "task": "Identify the exact factorial congruent to minus one modulo a prime.",
          "card": "wilsons-theorem"
        },
        "recognition": {
          "label": "Restoring the missing factors",
          "task": "List the k−1 factors from p−k+1 through p−1 and reduce each modulo p."
        },
        "carelessness": {
          "label": "Checking the sign",
          "task": "Evaluate the reduced formula at k=1 and k=2 before applying it to all ten indices."
        },
        "timing": {
          "label": "Pairing consecutive terms",
          "task": "Group the alternating signed indices in five adjacent pairs.",
          "card": "fx-pairing"
        },
        "connect": {
          "label": "Handling modular division",
          "task": "Explain why (k−1)! can be canceled modulo p and why the denominator p! cannot."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Verify that your method sends each term of the numerator to plus or minus its index."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2020-pumac-division-a-number-theory-5": {
    "practiceCard": "numeral-as-polynomial",
    "insight": "The divisibility must hold for every large c. Evaluate both digit polynomials modulo the value of the second polynomial at the smaller base.",
    "check": "An algebraic identity represents a base expansion only when every coefficient is a legal digit. Test the proposed bases separately at n=6 and n=9.",
    "diagnostic": {
      "question": "Which step in characterizing divable numbers needs practice?",
      "choices": {
        "concept": {
          "label": "Reading numerals as polynomials",
          "task": "Write P(a)=n and Q(b)=n for the two expansions. Explain why Q(a) is a proper integer between one and n.",
          "card": "numeral-as-polynomial"
        },
        "starting": {
          "label": "Using the universal quantifier",
          "task": "Choose c greater than b and congruent to a modulo Q(a). Trace divisibility through Q(c) and P(c)."
        },
        "recognition": {
          "label": "Constructing bases for a composite",
          "task": "Write n=pq with q at least p+2. Express it in bases q−1 and n−1, then compare the digit polynomials.",
          "card": "base-conversion"
        },
        "carelessness": {
          "label": "Checking the digit bounds",
          "task": "In the proposed base q−1, decide when the repeated digit p is too large. Treat 6 separately."
        },
        "timing": {
          "label": "Handling a prime square",
          "task": "Expand p² in base p−1. Check the digit two, then find a substitute expansion for 9."
        },
        "connect": {
          "label": "Counting the exceptions",
          "task": "Test the only possible base pair for 4 at c=4. Add the isolated exceptions to the prime count."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Give a proper divisor for every candidate that satisfies the condition and valid base witnesses for both 6 and 9."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2020-pumac-division-a-number-theory-2": {
    "practiceCard": "bounding-diophantine",
    "insight": "Compare the magnitude of twice the product with the sum using the largest absolute coordinate. Once a unit coordinate is forced, factor the two-variable equation.",
    "check": "Some signed divisor pairs give a zero coordinate. Discard them before counting the different orders of a triple with a repeated entry.",
    "diagnostic": {
      "question": "Which step in counting the nonzero triples needs practice?",
      "choices": {
        "concept": {
          "label": "Forcing a small coordinate",
          "task": "Assume every absolute value is at least two and bound both sides using the largest absolute value.",
          "card": "bounding-diophantine"
        },
        "starting": {
          "label": "Handling both possible signs",
          "task": "Use symmetry to place a unit coordinate first, then write one equation for each sign."
        },
        "recognition": {
          "label": "Factoring after fixing a coordinate",
          "task": "For a=1, multiply the remaining equation by two and complete a product of two odd factors.",
          "card": "factor-pair-counting"
        },
        "carelessness": {
          "label": "Removing forbidden zero entries",
          "task": "Translate each signed divisor pair back to b and c before accepting it."
        },
        "timing": {
          "label": "Avoiding duplicated orders",
          "task": "List the unordered triples first, then count permutations with the repeated coordinate."
        },
        "connect": {
          "label": "Checking the negative unit case",
          "task": "Recompute the constant in the factored equation for a=−1 and check each allowed signed pair."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Substitute your triples into the original equation and explain why a triple with no unit entries is impossible."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2025-smt-discrete-4": {
    "practiceCard": "number-of-divisors",
    "insight": "Factor the divisor count to list exponent patterns. Minimize the odd product before asking whether its factors can be equal.",
    "check": "The two odd numbers may coincide. Test equality in AM–GM against the divisor count of their product.",
    "diagnostic": {
      "question": "Which part of minimizing the sum of the two odd numbers needs practice?",
      "choices": {
        "concept": {
          "label": "Converting a divisor count",
          "task": "Write fifteen as a product of integers greater than one and subtract one from each factor to recover exponents.",
          "card": "number-of-divisors"
        },
        "starting": {
          "label": "Using oddness",
          "task": "Choose the smallest eligible primes for each exponent pattern, checking that distinct prime bases are required."
        },
        "recognition": {
          "label": "Assigning the larger exponent",
          "task": "Compare three to the fourth times five squared with five to the fourth times three squared."
        },
        "carelessness": {
          "label": "Comparing the single-prime case",
          "task": "Bound the smallest odd fourteenth power against the smallest product with two prime divisors."
        },
        "timing": {
          "label": "Moving from product to sum",
          "task": "Use AM–GM for positive factors and decide whether the smallest product admits equal factors.",
          "card": "am-gm"
        },
        "connect": {
          "label": "Testing equality",
          "task": "Factor 45 squared and compute its divisor count directly."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Explain why a larger product cannot yield a sum below the sum of the pair (45,45)."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2025-smt-discrete-3": {
    "practiceCard": "casework-method",
    "insight": "Fix the two corners first. Split on the central cell and draw only diagonals reachable from a vertex with even coordinate sum.",
    "check": "In the detour case both routes may be present in a single drawing. Subtract that one double count.",
    "diagnostic": {
      "question": "Which part of counting the diagonal paths needs practice?",
      "choices": {
        "concept": {
          "label": "Identifying forced cells",
          "task": "Look at the bottom-left and top-right vertices and mark the only diagonal that can meet each."
        },
        "starting": {
          "label": "Splitting on the middle cell",
          "task": "Draw both orientations of the central diagonal. Identify which orientation immediately joins the forced corner edges.",
          "card": "casework-method"
        },
        "recognition": {
          "label": "Finding the two detours",
          "task": "Starting at (1,1), follow only vertices of even coordinate sum to reach (2,2) without crossing the central cell."
        },
        "carelessness": {
          "label": "Counting the free diagonals",
          "task": "After fixing a specific three-cell detour, count how many of the nine cells still have a free choice."
        },
        "timing": {
          "label": "Avoiding double counting",
          "task": "Draw the unique configuration in which both three-cell detours work. Use it to correct the sum.",
          "card": "inclusion-exclusion"
        },
        "connect": {
          "label": "Separating paths from drawings",
          "task": "For a fixed orientation of all nine cells, decide whether two successful paths should contribute once or twice."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Split your final count into drawings with the direct central link and drawings that require a detour."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2019-pumac-division-a-geometry-6": {
    "practiceCard": "regular-polygon-area",
    "insight": "Freeze the ants whenever one reaches a vertex. Their midpoint lies halfway between the circumradius and apothem, and between these events it moves along a straight line.",
    "check": "The outer boundary of the star and the traced path have different corner counts. Compute the convex hull area once and apply each accepted convention.",
    "diagnostic": {
      "question": "Which part of tracking the midpoint or its convex hull needs practice?",
      "choices": {
        "concept": {
          "label": "Locating the midpoint events",
          "task": "Join the vertex and the opposite side midpoint through the center. Subtract the apothem from the circumradius and halve the result.",
          "card": "distance-midpoint"
        },
        "starting": {
          "label": "Finding the order of the tips",
          "task": "Follow the ants for half a side. Count how many vertex positions separate the old vertex from the new one."
        },
        "recognition": {
          "label": "Showing the hull is regular",
          "task": "Show the jump size is coprime to 2019 and that every intermediate midpoint stays on a segment between consecutive events."
        },
        "carelessness": {
          "label": "Simplifying the hull radius",
          "task": "Apply the half-angle identities to the difference between the circumradius and the apothem.",
          "card": "double-angle"
        },
        "timing": {
          "label": "Computing the hull area",
          "task": "Divide the convex hull into central triangles using the tip radius, then compare the result to the printed form.",
          "card": "regular-polygon-area"
        },
        "connect": {
          "label": "Distinguishing the corner conventions",
          "task": "Draw the five-point analogue. Count turns along its traced path and corners around its exterior outline separately."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check your area coefficient and exponent before deciding which of the two accepted corner conventions you used."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2019-pumac-division-a-geometry-5": {
    "practiceCard": "law-of-cosines",
    "insight": "Start at the tangent intersection to find the center distance. The angle shared by the two triangles then expresses both XC and XY with one variable.",
    "check": "The angle at A in triangle ACX is supplementary to CAB. Check the sign of its cosine before solving the cubic.",
    "diagnostic": {
      "question": "Which connection between the two circles needs practice?",
      "choices": {
        "concept": {
          "label": "Reading the empty sector",
          "task": "Draw the radii normal to the two tangents. Identify which supplementary angle is AZC."
        },
        "starting": {
          "label": "Computing the center separation",
          "task": "Apply the cosine law to the triangle formed by Z and the two circle centers.",
          "card": "law-of-cosines"
        },
        "recognition": {
          "label": "Using the right angle at C",
          "task": "Use opposite diameter rays CD and CY to show XC is perpendicular to CY. Express XC squared in terms of XY.",
          "card": "pythagorean-theorem"
        },
        "carelessness": {
          "label": "Reversing the radius at A",
          "task": "Compare rays AB and AX before writing the cosine of angle CAX."
        },
        "timing": {
          "label": "Eliminating an angle",
          "task": "Use CY=1 and angle XYC to express cos(CAB) as the reciprocal of XY."
        },
        "connect": {
          "label": "Factoring the resulting cubic",
          "task": "Try the negative square root of three as a root, then use the quadratic factor to identify the positive length."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that the distance you obtain is positive and satisfies both formulas for XC squared."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2019-bmt-discrete-math-9": {
    "practiceCard": "products-over-roots",
    "insight": "Recognize the denominators as one minus each root of the same polynomial. Differentiate the polynomial in product form.",
    "check": "Reduce the fourteenth power of z modulo its order eight, then match the requested minus sign when reading off b.",
    "diagnostic": {
      "question": "Which step in summing the fourteen reciprocals needs practice?",
      "choices": {
        "concept": {
          "label": "Identifying the polynomial",
          "task": "Raise each rotated copy of z to the fourteenth power and show the copies are distinct.",
          "card": "roots-of-unity"
        },
        "starting": {
          "label": "Matching the reciprocals",
          "task": "Differentiate the product over all roots and divide by the original product.",
          "card": "products-over-roots"
        },
        "recognition": {
          "label": "Choosing the evaluation point",
          "task": "Compare the variable denominator t minus a root with the denominator in the printed sum."
        },
        "carelessness": {
          "label": "Reducing the complex phase",
          "task": "Express z as an eighth root of unity and determine its fourteenth power."
        },
        "timing": {
          "label": "Avoiding fourteen evaluations",
          "task": "Compute the derivative of the two-term polynomial before substituting t=1."
        },
        "connect": {
          "label": "Reading the imaginary coefficient",
          "task": "Rationalize the denominator and compare the result term by term with a−bi."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Use the finite geometric-series identity on each reciprocal and check which powers survive the sum over rotations."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2019-bmt-discrete-math-8": {
    "practiceCard": "eulers-totient",
    "insight": "For each prime divisor of n, its predecessor divides twenty. Track which allowed prime power can contribute a factor of five to the totient.",
    "check": "Multiplying an odd n by two preserves its totient. Include this possibility whenever it produces a distinct integer.",
    "diagnostic": {
      "question": "Which part of reversing the totient needs practice?",
      "choices": {
        "concept": {
          "label": "Restricting candidate primes",
          "task": "Add one to each positive divisor of twenty and keep only prime results.",
          "card": "eulers-totient"
        },
        "starting": {
          "label": "Bounding the prime exponents",
          "task": "Use the prime-power totient formula to bound the exponent of each allowed prime.",
          "card": "exponent-tracking"
        },
        "recognition": {
          "label": "Locating the factor five",
          "task": "Identify the two sources of five in the product formula and explain why they cannot occur together."
        },
        "carelessness": {
          "label": "Including an optional factor two",
          "task": "In the case with a factor 25, list all coprime multipliers whose totient equals one."
        },
        "timing": {
          "label": "Enumerating the remaining totient two",
          "task": "When eleven divides n, find every possible coprime multiplier of totient two."
        },
        "connect": {
          "label": "Checking the final list",
          "task": "Compute the totient directly for each of the five candidates and add the candidates themselves."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Show why your list excludes every integer with both a prime factor 11 and a factor of 25."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-smt-discrete-9": {
    "practiceCard": "dirichlet-convolution",
    "insight": "Normalize by the square of n so the right side becomes a divisor convolution equal to a constant. Study powers of one prime before combining primes.",
    "check": "Check both signs at n=1 and explain why an odd prime factor cannot supply a missing factor of two in the denominator.",
    "diagnostic": {
      "question": "Which part of the convolution or the minimum needs practice?",
      "choices": {
        "concept": {
          "label": "Normalizing the divisor sum",
          "task": "Substitute g(n)=8f(n)/n² into every term of the divisor sum and cancel the common factor.",
          "card": "dirichlet-convolution"
        },
        "starting": {
          "label": "Handling the sign",
          "task": "Determine the two possible values at one. Explain how changing the sign at every input affects integrality."
        },
        "recognition": {
          "label": "Finding the prime-power coefficients",
          "task": "Write the convolution at a prime power as an ordinary coefficient sum and take the generating-function square root."
        },
        "carelessness": {
          "label": "Justifying multiplicativity",
          "task": "Extend the prime-power values by products. Check the divisor equation and use the two end terms to prove uniqueness.",
          "card": "multiplicative-functions"
        },
        "timing": {
          "label": "Reducing the minimality search",
          "task": "For an odd prime factor compare the central binomial coefficient to its full binomial row sum. Deduce what happens to the power of two."
        },
        "connect": {
          "label": "Testing powers of two",
          "task": "List the central binomial coefficients through exponent seven and check divisibility by eight."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Verify that f(128) is an integer for either sign and explain why the test covers smaller inputs with odd factors."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-smt-discrete-2": {
    "practiceCard": "squeeze-between-squares",
    "insight": "Write the number as a first block times a power of ten plus a suffix. Square the largest possible root first and compare the next smaller root.",
    "check": "Check whether you treated the suffix as a padded block or as a number with exactly 1012 decimal digits. The two readings have different unique maximizers.",
    "diagnostic": {
      "question": "Which part of maximizing the block difference needs practice?",
      "choices": {
        "concept": {
          "label": "Splitting the square into blocks",
          "task": "Divide the square by ten to the power 1012. Identify the quotient and remainder.",
          "card": "digit-manipulation"
        },
        "starting": {
          "label": "Choosing the largest eligible root",
          "task": "Use the strict upper bound of ten to the power 2024 on the square to bound its integer root."
        },
        "recognition": {
          "label": "Comparing the nearest competitor",
          "task": "Expand the next smaller square and bound every other first block by its first block.",
          "card": "squeeze-between-squares"
        },
        "carelessness": {
          "label": "Counting the digits of the extremizer",
          "task": "Write the blocks for the official square separately. Count the nines, the eight, and the final one."
        },
        "timing": {
          "label": "Bounding instead of searching",
          "task": "Use nonnegativity of the suffix to turn the bound on the first block into a bound on every smaller score."
        },
        "connect": {
          "label": "Interpreting a leading zero",
          "task": "If the suffix must have 1012 digits, impose the lower bound M/10 and find the first admissible t for roots M−t."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "State your suffix convention and compare your proposed square with a bound that covers every competing root."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2016-pumac-division-a-number-theory-8": {
    "practiceCard": "p-adic-valuation",
    "insight": "Count roots locally by comparing twice the valuation of k with the modulus exponent. Separate odd moduli from powers of two before multiplying.",
    "check": "When v₅(k)=5, the congruence at 5 is a zero-square condition. Its local count loses the factor of two supplied by the two unit signs.",
    "diagnostic": {
      "question": "Which local root count caused the divisibility error?",
      "choices": {
        "concept": {
          "label": "Splitting the modulus",
          "task": "Explain why local solutions combine independently and why the local counts multiply.",
          "card": "crt"
        },
        "starting": {
          "label": "Recognizing saturation",
          "task": "When twice the valuation reaches the modulus exponent, count x whose square is zero.",
          "card": "p-adic-valuation"
        },
        "recognition": {
          "label": "Counting the unit lifts",
          "task": "After dividing by the common square power, determine how many lifts of each unit solution remain."
        },
        "carelessness": {
          "label": "Treating modulus four separately",
          "task": "At v₂(k)=3, calculate the reduced modulus and count its odd unit roots directly."
        },
        "timing": {
          "label": "Bounding possible prime factors",
          "task": "Factor all possible local counts and identify which primes may occur in a divisor of their product."
        },
        "connect": {
          "label": "Coupling the exponents",
          "task": "Compare the powers of two supplied by 3, 5 and 7 when the exponent of 5 is four and when it is five."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Build a two-row count split at v₅(k)=5 and check the allowed upper bound on v₂(k) in each row."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2016-pumac-division-a-number-theory-7": {
    "practiceCard": "crt",
    "insight": "Track the residue of n modulo 2017 separately from its residue modulo 2016. A primitive-root exponent turns the power condition into divisibility of a product.",
    "check": "The interval covers a full joint period. Its potentially disputed endpoints both fail the original condition.",
    "diagnostic": {
      "question": "Which part of counting the self-powers needs practice?",
      "choices": {
        "concept": {
          "label": "Separating the two moduli",
          "task": "Write down the modulus that determines the base and the modulus that determines its exponent. Check their gcd.",
          "card": "crt"
        },
        "starting": {
          "label": "Choosing a primitive root",
          "task": "Express a nonzero residue modulo 2017 as a power of one generator and translate the congruence.",
          "card": "multiplicative-order"
        },
        "recognition": {
          "label": "Counting generator exponents",
          "task": "For fixed t, count the j modulo 2016 with 2016 dividing jt. Test the formula at t=0."
        },
        "carelessness": {
          "label": "Checking the interval endpoints",
          "task": "Find the length of a joint period and evaluate the original congruence at both printed endpoints."
        },
        "timing": {
          "label": "Factoring the gcd sum",
          "task": "Decompose 2016 into prime powers and use CRT to factor the sum over its complete residue system.",
          "card": "multiplicative-functions"
        },
        "connect": {
          "label": "Summing at a prime power",
          "task": "For a fixed valuation below e, multiply the number of residues by their gcd with the modulus. Treat the zero residue separately."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Compare your local counts for moduli 32, 9 and 7 before multiplying them."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-bmt-discrete-math-10": {
    "practiceCard": "tiling-a-board",
    "insight": "Color the grid before placing digits. Each repeated sum pairs distinct labels on disjoint sides, so a choice of that sum produces a domino tiling with one uncovered cell.",
    "check": "For two repeated sums, follow their forced edges alternately. Count the directed chain once for each starting cell and check whether three sums could coexist.",
    "diagnostic": {
      "question": "Which part of the grid count needs practice?",
      "choices": {
        "concept": {
          "label": "Turning repeated sums into dominoes",
          "task": "Prove two distinct edges of equal sum cannot meet, then determine the three possible unused labels.",
          "card": "tiling-a-board"
        },
        "starting": {
          "label": "Counting the uncovered-cell positions",
          "task": "Color the board like a checkerboard. Test a center hole and a corner hole separately."
        },
        "recognition": {
          "label": "Assigning the four label pairs",
          "task": "Fix one permitted sum and one tiling. Assign the pairs to dominoes, then choose the orientation of each pair."
        },
        "carelessness": {
          "label": "Respecting path orientation",
          "task": "Write the nine labels in their forced order for sums 9 and 10. Decide whether reversing the board path changes the placement."
        },
        "timing": {
          "label": "Counting the double intersections",
          "task": "Draw the paths starting at the center and at one fixed corner. Use board symmetry only after counting both.",
          "card": "inclusion-exclusion"
        },
        "connect": {
          "label": "Excluding three simultaneous modes",
          "task": "Compare the twelve grid edges with the four distinct sums incident with the center."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that each single-sum count is 6912 and that your overlap count is 40 for each unordered pair of sums."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2022-smt-algebra-7": {
    "practiceCard": "permutation-cycle-structure",
    "insight": "Give the output on one ordered pair a name and follow what the identity forces on the next two ordered pairs.",
    "check": "The diagonal rule excludes one-cycles. The whole domain has one member left over modulo three.",
    "diagnostic": {
      "question": "Which step in ruling out these functions needs practice?",
      "choices": {
        "concept": {
          "label": "Recognizing the cycle",
          "task": "Set c=f(a,b). Apply the identity twice to compute f(b,c) and f(c,a).",
          "card": "permutation-cycle-structure"
        },
        "starting": {
          "label": "Choosing which objects to count",
          "task": "Count ordered inputs in M times M. Each has exactly one output, so triples in the graph give the same count."
        },
        "recognition": {
          "label": "Defining the permutation",
          "task": "Map an ordered input to its second component paired with its output. Compute its third iterate."
        },
        "carelessness": {
          "label": "Ruling out a shorter orbit",
          "task": "A cycle length must divide three. Write down all equalities a fixed ordered pair would force."
        },
        "timing": {
          "label": "Avoiding function enumeration",
          "task": "Compute the size of the ordered domain modulo three before attempting to construct any tables."
        },
        "connect": {
          "label": "Using the diagonal restriction",
          "task": "Trace what happens when a pair has equal coordinates but its output is a different element."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check whether your counting argument partitions every ordered pair exactly once, including diagonal pairs."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2022-smt-algebra-6": {
    "practiceCard": "arctan-telescoping",
    "insight": "Sum the consecutive even integers first. The product of consecutive integers then appears in the denominator of the tangent difference formula.",
    "check": "The last upper index is 24. The final function is cotangent, so invert the tangent of the surviving angle.",
    "diagnostic": {
      "question": "Which step in telescoping the inverse cotangents needs practice?",
      "choices": {
        "concept": {
          "label": "Recognizing the inverse-tangent difference",
          "task": "Compute the tangent of arctan(n+1) minus arctan(n) and compare its denominator with the inner sum.",
          "card": "arctan-telescoping"
        },
        "starting": {
          "label": "Simplifying the inner sum",
          "task": "Factor out two and use the sum of the first n integers before applying any angle identities."
        },
        "recognition": {
          "label": "Justifying the branch",
          "task": "Bound the difference of the two positive arctangents between zero and a right angle."
        },
        "carelessness": {
          "label": "Keeping the correct endpoints",
          "task": "Write out the first two summands and the last summand and identify exactly which two angles survive."
        },
        "timing": {
          "label": "Avoiding individual angle evaluations",
          "task": "Cancel consecutive inverse tangents symbolically before using the difference formula at the endpoints."
        },
        "connect": {
          "label": "Converting the result to cotangent",
          "task": "Take the tangent of the remaining angle and invert its value once.",
          "card": "angle-addition"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Verify the formula for a single summand at n=1 and check the upper endpoint of the full sum."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2015-pumac-division-a-geometry-7": {
    "practiceCard": "circle-equation",
    "insight": "Take the common intersection D as origin. For any circle through D, the squared norm equals a real linear form, so the two intercepts can be eliminated.",
    "check": "Test the final circle at A, B and C. Reverse the intercept substitution at an ordinary point before using the circumradius.",
    "diagnostic": {
      "question": "Which step in determining the moving intersection needs practice?",
      "choices": {
        "concept": {
          "label": "Writing circles through the origin",
          "task": "Write a circle through D as squared norm equal to a linear form. Determine that form by evaluating it at B and Q.",
          "card": "circle-equation"
        },
        "starting": {
          "label": "Encoding the two similar triangles",
          "task": "Set D=0, B=1 and C=z. Use the order of vertices and the position of D to express A in z.",
          "card": "complex-bash"
        },
        "recognition": {
          "label": "Using the isosceles condition",
          "task": "Factor 1−z² in the equality of distances AB and AC. Deduce an equation for z plus its conjugate."
        },
        "carelessness": {
          "label": "Distinguishing oblique coordinates",
          "task": "Expand the squared length of x+yz. Keep the cross term involving z plus its conjugate."
        },
        "timing": {
          "label": "Eliminating both moving intercepts",
          "task": "Solve one circle equation for p and the other for q, then use the intercept form of the line at A."
        },
        "connect": {
          "label": "Establishing the full locus",
          "task": "Starting from an ordinary point on the resulting circle, recover P and Q and check that their line passes through A."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Once the circumcircle is identified, restore the original side lengths and compute its squared radius from the base and altitude.",
          "card": "circumradius-area"
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2015-pumac-division-a-geometry-6": {
    "practiceCard": "orthocenter-properties",
    "insight": "The equality on the altitude fixes the product tan B tan C. Express the tangent triangle’s sides through three individual contact lengths before using the progression.",
    "check": "The desired area belongs to the inscribed triangle with circumradius one. Convert the three tangents back to sines.",
    "diagnostic": {
      "question": "Which connection between the two triangles needs practice?",
      "choices": {
        "concept": {
          "label": "Using the midpoint on the altitude",
          "task": "Place the foot at the origin. Take the dot product of BH and AC to determine the signed product of the base coordinates.",
          "card": "orthocenter-properties"
        },
        "starting": {
          "label": "Finding the contact lengths",
          "task": "Draw the two radii to a pair of contacts and bisect their central angle. Express the tangent segment using the inscribed angle.",
          "card": "incircle-tangent-lengths"
        },
        "recognition": {
          "label": "Transferring the progression",
          "task": "Write each side of the tangent triangle as the total of all three contact lengths minus one length. Find the middle term."
        },
        "carelessness": {
          "label": "Ordering the three tangents",
          "task": "Use their positive product and the angle addition formula to decide which tangent must be the largest."
        },
        "timing": {
          "label": "Solving the two conditions",
          "task": "Combine the progression with tan A=tan B+tan C before substituting the known product."
        },
        "connect": {
          "label": "Returning to the inscribed area",
          "task": "Use a=2R sin A and the other two sine-law identities to express the area in the three sines.",
          "card": "trig-area-circumradius"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that your three angles give both the midpoint condition and three tangent-triangle sides in arithmetic progression."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2019-bmt-algebra-8": {
    "practiceCard": "roots-of-unity-filter",
    "insight": "Attach a variable to the number of heads and average over the fourth roots of unity. After computing the probability, reduce the correction term before considering alternative representations.",
    "check": "An explicit tuple gives an upper bound. Prove lower bounds on the two partial sums that still hold if the fraction has been scaled.",
    "diagnostic": {
      "question": "Which step in filtering or minimizing the coin probability needs practice?",
      "choices": {
        "concept": {
          "label": "Filtering exponents modulo four",
          "task": "Average 1, iᵏ, (−1)ᵏ and (−i)ᵏ for each residue of k modulo four.",
          "card": "roots-of-unity-filter"
        },
        "starting": {
          "label": "Building the generating polynomial",
          "task": "Mark each head with t and each tail with 1. Write the polynomial for 100 independent flips.",
          "card": "binomial-probability"
        },
        "recognition": {
          "label": "Evaluating the conjugate pair",
          "task": "Find the modulus and argument of q+ip, then take the real part of its hundredth power.",
          "card": "de-moivre"
        },
        "carelessness": {
          "label": "Reducing the high-angle cosine",
          "task": "Reduce 100 times 75 degrees modulo 360 before substituting its cosine."
        },
        "timing": {
          "label": "Bounding the numerator search",
          "task": "Assume a+b is at most 28. Filter the resulting pairs by size, then by powers modulo 25 and 125."
        },
        "connect": {
          "label": "Handling unreduced fractions",
          "task": "Prove the reduced denominator divides c times d to the e. Under a sum budget of 37, count how many factors of three d can supply."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that your two lower bounds sum to 67 and give one tuple that attains both simultaneously."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2019-bmt-algebra-7": {
    "practiceCard": "newtons-sums",
    "insight": "Write the cubic power sum in the three elementary symmetric sums. The fractional constant disappears when multiplied by three.",
    "check": "Include both signs of each divisor of four, then test which sign gives integral b.",
    "diagnostic": {
      "question": "Where did you lose a possible coefficient pair?",
      "choices": {
        "concept": {
          "label": "Converting cubes to coefficients",
          "task": "Write the identity for the sum of three cubes in terms of the root sum, pair sum and product.",
          "card": "newtons-sums"
        },
        "starting": {
          "label": "Assigning the signs in Vieta",
          "task": "Read the three symmetric sums from the monic cubic. Check the sign of the product against the positive constant term."
        },
        "recognition": {
          "label": "Seeing the divisor restriction",
          "task": "Rearrange the zero cube sum so that one side is four and the other visibly has a factor a.",
          "card": "factor-pair-counting"
        },
        "carelessness": {
          "label": "Including negative values of a",
          "task": "List all six signed divisors of four. Circle the three congruent to two modulo three."
        },
        "timing": {
          "label": "Filtering before substitution",
          "task": "Reduce the cubic equation modulo three and use the fact that the cube of any residue equals that residue."
        },
        "connect": {
          "label": "Checking sufficiency",
          "task": "Calculate b for each surviving a and substitute it into the cubic power sum."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Compare your coefficient pairs with the signed divisor condition and verify each one without solving the cubic."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2014-smt-algebra-4": {
    "practiceCard": "quadratic-root-location",
    "insight": "Only the signs are prescribed; the sizes of x₁, x₂ and x₃ are free. The equation is a sum of three nonzero terms, so it can vanish exactly when those terms do not all have the same sign.",
    "check": "Count the failures: a₁=a₃ and the term x₂x₄ has the sign of x₁. With a₁ chosen, a₂ fixes a₄, so there are 2·2=4 failures and 12 successes.",
    "diagnostic": {
      "question": "Which step in counting the satisfiable tuples needs practice?",
      "choices": {
        "concept": {
          "label": "Signs of the roots of a quadratic",
          "task": "For x²+bx+c with prescribed signs of b and c, decide which signs its real roots can have.",
          "card": "quadratic-root-location"
        },
        "starting": {
          "label": "Reading the condition",
          "task": "Restate it: x₁, …, x₄ have prescribed signs and satisfy one equation. Which quantities can you still choose freely?"
        },
        "recognition": {
          "label": "Seeing the three signed terms",
          "task": "Write the left side as x₁x₄²+x₂x₄+x₃ and list the sign of each term in terms of a₁, …, a₄."
        },
        "carelessness": {
          "label": "Counting the failing tuples",
          "task": "List the four tuples that fail and check each one by its three term signs."
        },
        "timing": {
          "label": "Casework on all sixteen tuples",
          "task": "Count the failing tuples instead: they need all three terms of one sign."
        },
        "connect": {
          "label": "Using Vieta's formulas on the roots",
          "task": "Divide by x₁ and use the sum and product of the roots of x²+bx+c to see which signs of x₄ are possible.",
          "card": "vietas-quadratic"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "List the four failing tuples and check that every other tuple has terms of both signs."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2014-smt-algebra-5": {
    "practiceCard": "product-sum",
    "insight": "Adding the condition at x−1 and x+1 produces the factor cos a on one side and cos 29 on the other. That forces a≡±29 (mod 2π), and the sign of sin b decides which branch is allowed.",
    "check": "With b=π, sin(ax+π)=−sin ax. For a=10π−29, −sin((10π−29)x)=sin(29x) at every integer x, since 10πx is a multiple of 2π.",
    "diagnostic": {
      "question": "Which step in finding the smallest a needs practice?",
      "choices": {
        "concept": {
          "label": "Using sum-to-product",
          "task": "Write sin(θ−a)+sin(θ+a) as a product and apply it with θ=ax+b.",
          "card": "product-sum"
        },
        "starting": {
          "label": "Finding a condition on a alone",
          "task": "Use x=0 to find b, then combine the conditions at neighbouring integers so that x drops out."
        },
        "recognition": {
          "label": "Allowing the negative branch",
          "task": "Check whether a=−29 can work with b=π: compute sin(−29x+π)."
        },
        "carelessness": {
          "label": "Comparing with multiples of π",
          "task": "Place 29 between consecutive multiples of π and compute both 29−8π and 10π−29."
        },
        "timing": {
          "label": "Testing many values of x",
          "task": "Stop substituting single integers; one identity at x±1 gives the condition for all x at once."
        },
        "connect": {
          "label": "Shifting by π",
          "task": "Use sin(θ+π)=−sin θ to turn b=π into a sign change.",
          "card": "reduction-identities"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check your a and b at x=1, 2 and 3 by direct computation before comparing candidates."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2014-smt-algebra-6": {
    "practiceCard": "am-gm",
    "insight": "With a=x−y and b=y−z, the sum 1/a+1/b equals (a+b)/(ab), and the constraint replaces ab by 17/(a+b). Everything becomes a function of s=a+b, and AM-GM bounds s from below.",
    "check": "At s=∛68, s²/17=4/∛68 and 1/s=1/∛68, so the value is 5/∛68≈1.225.",
    "diagnostic": {
      "question": "Which step in minimizing the expression needs practice?",
      "choices": {
        "concept": {
          "label": "Bounding a product by a sum",
          "task": "Use AM-GM to show ab≤(a+b)²/4 and find when equality holds.",
          "card": "am-gm"
        },
        "starting": {
          "label": "Naming the differences",
          "task": "Set a=x−y and b=y−z, and rewrite both the constraint and the expression in a and b."
        },
        "recognition": {
          "label": "Reducing to one variable",
          "task": "Combine 1/a+1/b into one fraction and use ab(a+b)=17 to remove ab."
        },
        "carelessness": {
          "label": "Simplifying the cube roots",
          "task": "Write s²/17+1/s at s=∛68 over the common denominator ∛68."
        },
        "timing": {
          "label": "Expanding with three variables",
          "task": "Replace x, y and z by the two gaps; the third gap is their sum."
        },
        "connect": {
          "label": "Checking the minimum's direction",
          "task": "Show that s²/17+1/s increases for s≥∛68, so the smallest allowed s gives the minimum."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check your minimum by evaluating the original expression at a=b=∛68/2."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2014-smt-algebra-7": {
    "practiceCard": "vietas-general",
    "insight": "The number of real roots changes only at a double root. Writing the roots as r, r, s and using Vieta's formulas gives a cubic for r with a rational root.",
    "check": "At q=−39/4, (x−3/2)²(x+4)=x³+x²−39x/4+9.",
    "diagnostic": {
      "question": "Which step in finding p needs practice?",
      "choices": {
        "concept": {
          "label": "Vieta's formulas for a cubic",
          "task": "Write the three Vieta equations for roots r, r, s of x³+x²+qx+9.",
          "card": "vietas-general"
        },
        "starting": {
          "label": "Seeing why a double root matters",
          "task": "Explain why the number of real roots can change only when two roots meet."
        },
        "recognition": {
          "label": "Finding the rational root",
          "task": "Test r=3/2 in 2r³+r²−9 and factor out (2r−3)."
        },
        "carelessness": {
          "label": "Sign of q",
          "task": "Compute q=r²+2rs with r=3/2 and s=−4, keeping the negative sign."
        },
        "timing": {
          "label": "Using the discriminant",
          "task": "Avoid the cubic discriminant: the double-root equations are much shorter."
        },
        "connect": {
          "label": "Choosing the right side",
          "task": "Check one value above and one below your p to see which side has exactly one real root."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Factor the cubic at your value of q and check that it has a repeated root."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2014-smt-algebra-8": {
    "practiceCard": "comparing-coefficients",
    "insight": "Compare degrees first: deg P(P)=d² must equal 16d, so P has degree 16. Then P(x)−x¹⁶ must be a cubic, and its cube produces the term 3x³⁵ that nothing else can cancel.",
    "check": "With P=x¹⁶+x³, P(P)=P¹⁶+P³ and P³−x⁴⁸=3x³⁵+3x²²+x⁹.",
    "diagnostic": {
      "question": "Which step in finding the smallest degree needs practice?",
      "choices": {
        "concept": {
          "label": "Matching leading terms",
          "task": "Compare the leading coefficients of P(P(x)) and P(x)¹⁶ when deg P=16.",
          "card": "comparing-coefficients"
        },
        "starting": {
          "label": "Counting degrees",
          "task": "Write the degree of each side in terms of d=deg P and decide which values of d are possible."
        },
        "recognition": {
          "label": "Isolating the correction",
          "task": "Set R=P−x¹⁶ and show that R(P(x))=x⁴⁸+Q(x)."
        },
        "carelessness": {
          "label": "Expanding the cube",
          "task": "Find the term of (x¹⁶+R)³ just after x⁴⁸ when R is a monic cubic."
        },
        "timing": {
          "label": "Guessing a particular P",
          "task": "Prove which degrees are forced before trying examples; one example then shows 35 is reached."
        },
        "connect": {
          "label": "Ruling out cancellation",
          "task": "Explain why αP², βP and γ cannot reach degree 35."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check your answer by expanding P(P(x))−P(x)¹⁶−x⁴⁸ for P=x¹⁶+x³."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2014-smt-algebra-9": {
    "practiceCard": "ramanujan-nested-radical",
    "insight": "Look for a number m with m³=−1+a_k·(next value). Since (k²+3k+3)(k+3)=(k+2)³+1, the value k+2 reproduces itself one level down, so 3 is the value of the infinite radical.",
    "check": "At k=1, a₁=7 and 7·4−1=27=3³. The finite radicals stay below 3 because the innermost term a_n is smaller than a_n(n+3).",
    "diagnostic": {
      "question": "Which step in finding the bound needs practice?",
      "choices": {
        "concept": {
          "label": "Self-reproducing nested radicals",
          "task": "Show that n+2=∛(−1+a_n(n+3)) and apply it repeatedly from n=1.",
          "card": "ramanujan-nested-radical"
        },
        "starting": {
          "label": "Guessing the value",
          "task": "Compute b₁, b₂ and b₃ numerically and guess the limit."
        },
        "recognition": {
          "label": "Spotting the identity",
          "task": "Expand (k+2)³+1 and compare it with (k²+3k+3)(k+3)."
        },
        "carelessness": {
          "label": "Comparing nested radicals",
          "task": "Explain why replacing the innermost a_n(n+3) by a_n makes the whole radical smaller."
        },
        "timing": {
          "label": "Expanding the radicals",
          "task": "Do not expand the nested cubes; compare each level with k+2 instead."
        },
        "connect": {
          "label": "Showing the bound is sharp",
          "task": "Show that the gap (k+2)−v_k shrinks by at least a_k/a_{k+1} per level, so b_n approaches 3."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Evaluate b_n for n=1, 2 and 3 and check that they increase towards your value."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2014-smt-algebra-10": {
    "practiceCard": "telescoping",
    "insight": "Each numerator is u_i², where u_i=x_iy₂₀₁₄−y_ix₂₀₁₄ satisfies the same recurrence and vanishes at i=2014. Multiplying the recurrence by u_i turns it into a telescoping identity for the sum of squares.",
    "check": "Test a small case: for N=2, y₂=−3 and x₂=1, and the sum (u₀²+u₁²)/y₂² is (9+1)/9=10/9, which equals 1−x₂/(3y₂)=1+1/9.",
    "diagnostic": {
      "question": "Which step in evaluating the sum needs practice?",
      "choices": {
        "concept": {
          "label": "Collapsing a sum",
          "task": "Show that u_iu_{i+1}−u_{i−1}u_i summed over i leaves only the end terms.",
          "card": "telescoping"
        },
        "starting": {
          "label": "Combining the two sequences",
          "task": "Show that u_i=x_iy_N−y_ix_N satisfies the recurrence and find u₀, u₁ and u_N."
        },
        "recognition": {
          "label": "Finding the multiplier",
          "task": "Multiply u_{i+1}+3u_i−u_{i−1}=0 by u_i and compare the result with the terms you want to sum."
        },
        "carelessness": {
          "label": "Endpoint values",
          "task": "Compute u₀=y_N and u₁=−x_N, and remember that i=0 is outside the telescoping range."
        },
        "timing": {
          "label": "Solving the recurrences explicitly",
          "task": "Avoid the closed forms; the telescoping identity needs only the recurrence.",
          "card": "linear-recurrence"
        },
        "connect": {
          "label": "Expressing the answer",
          "task": "Use x_i=y_{i−1} and the recurrence to rewrite 3y_N−x_N as −y_{N+1}."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check your formula for N=2 and N=3 by computing the sum directly."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2014-smt-geometry-1": {
    "practiceCard": "parallelogram-area",
    "insight": "Three vertices of a parallelogram form a triangle that is half of it. With A and C at the same height, the triangle's base and height can be read off.",
    "check": "Base AC=6, height 3, triangle area 9, parallelogram area 18.",
    "diagnostic": {
      "question": "Which step in finding the parallelogram's area needs practice?",
      "choices": {
        "concept": {
          "label": "Parallelogram and triangle areas",
          "task": "Explain why a diagonal cuts a parallelogram into two triangles of equal area.",
          "card": "parallelogram-area"
        },
        "starting": {
          "label": "Choosing a base",
          "task": "Find two of the points with the same y-coordinate and use that segment as a base."
        },
        "recognition": {
          "label": "Finding the fourth vertex",
          "task": "You do not need the fourth vertex; the triangle already gives half the area."
        },
        "carelessness": {
          "label": "Reading the height",
          "task": "Measure the height as the difference of y-coordinates between B and line AC.",
          "card": "triangle-area-standard"
        },
        "timing": {
          "label": "Using the shoelace formula",
          "task": "With a horizontal side, base and height are quicker than the full shoelace formula."
        },
        "connect": {
          "label": "Halving or doubling",
          "task": "Decide whether the triangle is half or all of the parallelogram before multiplying."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Compute the area again with the shoelace formula on A, B and C and double it."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2014-smt-geometry-3": {
    "practiceCard": "triangle-similarity",
    "insight": "Put the scoop's center at the center of the opening, so its lower half sits in the cone. In the axial cross-section, the radius is the distance from that center to the slant side.",
    "check": "The distance from the opening's center to the slant side is (5·10)/(5√5)=2√5≈4.47, less than the opening radius 5.",
    "diagnostic": {
      "question": "Which step in finding the scoop's radius needs practice?",
      "choices": {
        "concept": {
          "label": "Similar right triangles",
          "task": "Match the triangle with legs 5 and 10 to the triangle formed by the center, the point of tangency and the apex.",
          "card": "triangle-similarity"
        },
        "starting": {
          "label": "Setting up the cross-section",
          "task": "Draw the axial section: an isosceles triangle with the circle centred on its top side."
        },
        "recognition": {
          "label": "Placing the center",
          "task": "Explain why centring the scoop on the opening keeps exactly half of it inside."
        },
        "carelessness": {
          "label": "The slant length",
          "task": "Compute the slant side √(5²+10²)=5√5 before forming the ratio."
        },
        "timing": {
          "label": "Using volumes",
          "task": "No volume integral is needed; the tangency condition alone fixes r."
        },
        "connect": {
          "label": "Tangent radius",
          "task": "Use that the radius to the point of tangency is perpendicular to the slant side.",
          "card": "tangent-facts"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Compute the distance from (0,10) to the line through the apex and (5,10) and compare it with your r."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2014-smt-geometry-4": {
    "practiceCard": "coordinate-bash",
    "insight": "With the right angle at the origin, the sum of squared distances is a quadratic in x plus a quadratic in y. Each one is minimized separately, at the centroid.",
    "check": "At X=(4/3,1): AX²=16/9+4, BX²=16/9+1 and CX²=64/9+1, which add to 50/3.",
    "diagnostic": {
      "question": "Which step in minimizing the sum of squares needs practice?",
      "choices": {
        "concept": {
          "label": "Placing coordinates",
          "task": "Put the right angle at the origin and the legs on the axes, then write each squared distance.",
          "card": "coordinate-bash"
        },
        "starting": {
          "label": "Separating the variables",
          "task": "Collect the x-terms and the y-terms of the sum separately."
        },
        "recognition": {
          "label": "Recognizing the centroid",
          "task": "Show that the minimizing point is the average of the three vertices."
        },
        "carelessness": {
          "label": "Completing the square",
          "task": "Write 3x²−8x as 3(x−4/3)²−16/3 and finish the y-part the same way.",
          "card": "vertex-form"
        },
        "timing": {
          "label": "Using calculus or trial points",
          "task": "Completing the square in each variable finds the minimum directly."
        },
        "connect": {
          "label": "Checking the point is inside",
          "task": "Confirm that (4/3,1) lies inside the triangle."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Evaluate the sum at the centroid using (AB²+BC²+CA²)/3."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2014-smt-geometry-5": {
    "practiceCard": "isosceles-trapezoid",
    "insight": "Equal 30° angles at A and B on the same chord make ABDX an isosceles trapezoid, so AX=DB; likewise AY=DC. The three 30° angles also make ∠BDC a right angle.",
    "check": "DB²+DC²=400 and DB−DC=10 give DB=5+5√7 and DC=−5+5√7, whose product is 175−25=150.",
    "diagnostic": {
      "question": "Which step in finding AX·AY needs practice?",
      "choices": {
        "concept": {
          "label": "Isosceles trapezoids in a circle",
          "task": "Show that a cyclic quadrilateral with equal angles at the ends of one side has equal legs.",
          "card": "isosceles-trapezoid"
        },
        "starting": {
          "label": "Starting from the two circles",
          "task": "Mark the equal angles ∠XAB and ∠DBA on the first circle and compare the chords they cut off."
        },
        "recognition": {
          "label": "Transferring the lengths",
          "task": "Replace AX by DB and AY by DC, so the target becomes DB·DC."
        },
        "carelessness": {
          "label": "Using DB−DC",
          "task": "Square DB−DC=10 and subtract it from DB²+DC²=400.",
          "card": "pythagorean-theorem"
        },
        "timing": {
          "label": "Solving for DB and DC",
          "task": "Avoid solving for each length; the product comes straight from the two equations."
        },
        "connect": {
          "label": "Finding ∠BDC",
          "task": "Explain why ∠BDC equals the sum of the three 30° angles when D is inside the triangle.",
          "card": "cyclic-equal-angles"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that your DB and DC satisfy DB²+DC²=400 and DB−DC=10."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2014-smt-geometry-6": {
    "practiceCard": "ellipse-properties",
    "insight": "Put A at the end of the minor axis. The other two vertices are (±t, 1−√3t), and requiring one of them to lie on the ellipse gives a linear equation for t.",
    "check": "With t=8√3/13: t²/4=48/169 and 1−√3t=−11/13, whose square is 121/169; these add to 1.",
    "diagnostic": {
      "question": "Which step in finding the triangle's area needs practice?",
      "choices": {
        "concept": {
          "label": "Equation of an ellipse",
          "task": "Write the equation of the ellipse with major axis 4 and minor axis 2, centred at the origin.",
          "card": "ellipse-properties"
        },
        "starting": {
          "label": "Placing the triangle",
          "task": "Put A=(0,1) and write B and C in terms of half the side length."
        },
        "recognition": {
          "label": "Using the equilateral shape",
          "task": "Explain why the base vertices sit √3t below A when the half-side is t.",
          "card": "equilateral-triangle-facts"
        },
        "carelessness": {
          "label": "Solving for t",
          "task": "Expand (1−√3t)² and cancel the constant term before dividing by t."
        },
        "timing": {
          "label": "Stretching to a circle",
          "task": "Coordinates on the ellipse are shorter here than stretching the figure into a circle."
        },
        "connect": {
          "label": "From side to area",
          "task": "Use area=(√3/4)·side² with side 2t."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that B lies on the ellipse and that AB=BC for your value of t."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2014-smt-geometry-7": {
    "practiceCard": "thales-theorem",
    "insight": "The feet D and E see segment CH at right angles, so the circle through C, D and E has diameter CH. In any triangle CH=2R cos C.",
    "check": "H=(5,15/4) and C=(14,0), so CH=√(81+225/16)=39/4.",
    "diagnostic": {
      "question": "Which step in finding the circumference needs practice?",
      "choices": {
        "concept": {
          "label": "Right angles and diameters",
          "task": "Explain why a point P with ∠CPH=90° lies on the circle with diameter CH.",
          "card": "thales-theorem"
        },
        "starting": {
          "label": "Introducing the orthocenter",
          "task": "Mark where the altitudes from A and B meet and look for right angles at D and E."
        },
        "recognition": {
          "label": "Finding the diameter",
          "task": "Identify which segment is a diameter of the circle through C, D and E."
        },
        "carelessness": {
          "label": "Using the 13-14-15 triangle",
          "task": "Recall the altitude 12 to the side 14 and the segments 5 and 9 it cuts off.",
          "card": "triangle-13-14-15"
        },
        "timing": {
          "label": "Computing the circumcenter directly",
          "task": "Find the diameter CH instead of solving for the center of circle CDE."
        },
        "connect": {
          "label": "Distance from a vertex to H",
          "task": "Use CH=2R cos C, or coordinates, to find CH.",
          "card": "orthocenter-properties"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that D and E are both 39/8 from the midpoint of CH."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2014-smt-geometry-8": {
    "practiceCard": "midsegment-theorem",
    "insight": "Every point of MN is the midpoint of C and a point of AB. So the locus is the set swept by a circle of radius 1/2 whose centre slides along a segment of length √2/2.",
    "check": "The stadium has area π/4+√2/2≈1.492; the lens of two radius-1/2 disks with centres √2/2 apart has area π/8−1/4≈0.143.",
    "diagnostic": {
      "question": "Which step in finding the locus area needs practice?",
      "choices": {
        "concept": {
          "label": "Midpoints and half-size copies",
          "task": "Show that as C moves, M moves on a circle of radius 1/2 centred at the midpoint of OA.",
          "card": "midsegment-theorem"
        },
        "starting": {
          "label": "Describing the locus",
          "task": "Write a point of MN as (C+P)/2 with P on AB and describe the set for a fixed P."
        },
        "recognition": {
          "label": "Union of circles",
          "task": "Decide which points lie on some circle of radius 1/2 centred on a short segment."
        },
        "carelessness": {
          "label": "Lens area",
          "task": "Find the area of the overlap of two radius-1/2 disks whose centres are √2/2 apart.",
          "card": "circular-segment"
        },
        "timing": {
          "label": "Tracking C around the circle",
          "task": "Describe the whole union of circles at once instead of following C arc by arc."
        },
        "connect": {
          "label": "Combining the pieces",
          "task": "Add the stadium pieces and subtract the lens, checking each piece once.",
          "card": "area-by-pieces"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check your area numerically: it should be about 1.35."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2014-smt-geometry-9": {
    "practiceCard": "ptolemys-theorem",
    "insight": "Ptolemy's theorem with AB=AD gives BC+CD=AC·BD/AB=10. Moving triangle ADC to sit beside B turns ABCD into an isosceles triangle with sides 6, 6 and 10.",
    "check": "Triangle ACE has legs 6 and base 10, so its height is √11 and its area 5√11≈16.58.",
    "diagnostic": {
      "question": "Which step in finding the area needs practice?",
      "choices": {
        "concept": {
          "label": "Ptolemy's theorem",
          "task": "Write Ptolemy's equation for ABCD and use AB=AD to find BC+CD.",
          "card": "ptolemys-theorem"
        },
        "starting": {
          "label": "Reading the ratio",
          "task": "Write BD in terms of AB and substitute it into Ptolemy's equation."
        },
        "recognition": {
          "label": "Rearranging the quadrilateral",
          "task": "Extend CB past B by CD and compare the new triangle with ADC.",
          "card": "triangle-congruence"
        },
        "carelessness": {
          "label": "The isosceles height",
          "task": "Find the height of a triangle with sides 6, 6 and 10.",
          "card": "pythagorean-theorem"
        },
        "timing": {
          "label": "Maximizing over shapes",
          "task": "Before optimizing, check whether the area depends on the shape at all."
        },
        "connect": {
          "label": "Supplementary angles",
          "task": "Use ∠ABC+∠ADC=180° to show ∠ABE=∠ADC.",
          "card": "cyclic-opposite-angles"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Build one admissible quadrilateral in coordinates and compute its area."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2014-smt-geometry-10": {
    "practiceCard": "angle-bisector-theorem",
    "insight": "The two bisectors at B are perpendicular, so DE is a diameter on line AC. Reflecting in AC swaps F with the second point of BC on the circle and sends B to X, which shows FG is another diameter.",
    "check": "CD=65/17 and CE=65/7, so DE=65·24/119=1560/119≈13.11.",
    "diagnostic": {
      "question": "Which step in finding FG needs practice?",
      "choices": {
        "concept": {
          "label": "Internal and external bisectors",
          "task": "Show that the internal and external bisectors at a vertex are perpendicular.",
          "card": "angle-bisectors-of-lines"
        },
        "starting": {
          "label": "Finding a diameter",
          "task": "Use the right angle ∠DBE to locate a diameter of ω.",
          "card": "thales-theorem"
        },
        "recognition": {
          "label": "Using the reflection",
          "task": "Reflect the figure in line AC and find the images of F, B and line AB."
        },
        "carelessness": {
          "label": "External bisector ratio",
          "task": "Apply CE/AE=BC/AB with E beyond C to find CE.",
          "card": "angle-bisector-theorem"
        },
        "timing": {
          "label": "Coordinates for X and G",
          "task": "Look for a symmetry before computing intersections; it shows FG=DE."
        },
        "connect": {
          "label": "Showing G is on BC",
          "task": "Explain why the second point of AX on ω is the reflection of F."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that F and G both lie on ω and that FG passes through its centre."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2014-smt-general-23": {
    "practiceCard": "vietas-quadratic",
    "insight": "Integer roots with positive product and negative sum are −c and −d with c+d=a. So the values of b are the products c(a−c).",
    "check": "For a=5, b is 1·4=4 or 2·3=6, whose average is 5.",
    "diagnostic": {
      "question": "Which step in finding a needs practice?",
      "choices": {
        "concept": {
          "label": "Sum and product of roots",
          "task": "Write a and b in terms of the two roots of x²+ax+b.",
          "card": "vietas-quadratic"
        },
        "starting": {
          "label": "Starting with small a",
          "task": "List the values of b for a=2, 3, 4 and 5 and average them."
        },
        "recognition": {
          "label": "Signs of the roots",
          "task": "Explain why both integer roots must be negative when a and b are positive."
        },
        "carelessness": {
          "label": "Counting each b once",
          "task": "Average the distinct values of b; c(a−c) and (a−c)c are the same value."
        },
        "timing": {
          "label": "A general formula first",
          "task": "Try small values of a before deriving the general average."
        },
        "connect": {
          "label": "Proving uniqueness",
          "task": "Compute the average for odd and even a and solve for when it equals a."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check your a by listing every factorization of each b."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2014-smt-advanced-1": {
    "practiceCard": "independent-events",
    "insight": "The fourth flip is the first head exactly when the first four flips are T, T, T, H. The fifth flip is irrelevant.",
    "check": "Count sequences: 2 of the 32 equally likely outcomes start TTTH.",
    "diagnostic": {
      "question": "Which step in finding the probability needs practice?",
      "choices": {
        "concept": {
          "label": "Multiplying independent probabilities",
          "task": "Multiply the probabilities of T, T, T and H on four independent flips.",
          "card": "independent-events"
        },
        "starting": {
          "label": "Translating the condition",
          "task": "Write the event as a pattern of outcomes for the first four flips."
        },
        "recognition": {
          "label": "The fifth flip",
          "task": "Decide whether the fifth flip affects the event."
        },
        "carelessness": {
          "label": "Counting powers of 1/2",
          "task": "Count the flips that are fixed by the event, then raise 1/2 to that power."
        },
        "timing": {
          "label": "Listing all sequences",
          "task": "Use the pattern directly instead of listing all 32 sequences."
        },
        "connect": {
          "label": "First head versus some head",
          "task": "Compare 'the fourth flip is heads' with 'the fourth flip is the first head'."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Count the sequences of five flips that start TTTH and divide by 32."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2014-smt-advanced-3": {
    "practiceCard": "casework-method",
    "insight": "Fix the common difference d. The first digit must be at least 1, and the last digit a+3d must lie between 0 and 9, which bounds a in each case.",
    "check": "Negative differences allow a final 0, so they give more numbers than positive ones: 7+4+1 against 6+3.",
    "diagnostic": {
      "question": "Which step in counting the numbers needs practice?",
      "choices": {
        "concept": {
          "label": "Splitting into cases",
          "task": "Make one case for each common difference from −3 to 3 and count each.",
          "card": "casework-method"
        },
        "starting": {
          "label": "Choosing the case split",
          "task": "Decide which single quantity determines the number once the first digit is known."
        },
        "recognition": {
          "label": "Leading zeros and final zeros",
          "task": "Check which differences allow a last digit of 0 and which forbid a first digit of 0."
        },
        "carelessness": {
          "label": "Counting each case",
          "task": "For each d, find the smallest and largest allowed first digit."
        },
        "timing": {
          "label": "Listing every number",
          "task": "Count each case by its range of first digits instead of listing numbers."
        },
        "connect": {
          "label": "Symmetry between d and −d",
          "task": "Explain why reversing digits does not pair the cases d and −d exactly."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Count the cases again by reading each number backwards."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2014-smt-advanced-4": {
    "practiceCard": "fundamental-theorem-arithmetic",
    "insight": "f(x) depends only on which primes divide x. The sets of primes with product below 10 are {2}, {3}, {5}, {7} and {2,3}.",
    "check": "The nine numbers of the form 2^i3^j are 6, 12, 18, 24, 36, 48, 54, 72 and 96.",
    "diagnostic": {
      "question": "Which step in counting the integers needs practice?",
      "choices": {
        "concept": {
          "label": "Prime factorization",
          "task": "Write f(x) using the prime factorization of x and list the prime sets with product below 10.",
          "card": "fundamental-theorem-arithmetic"
        },
        "starting": {
          "label": "Reformulating the condition",
          "task": "Translate f(x)<10 into a condition on which primes may divide x."
        },
        "recognition": {
          "label": "Seeing the five families",
          "task": "Group x by its set of prime factors before listing."
        },
        "carelessness": {
          "label": "Listing 2^i3^j",
          "task": "List the products of positive powers of 2 and 3 below 100 in a table.",
          "card": "organized-listing"
        },
        "timing": {
          "label": "Checking all 98 numbers",
          "task": "Build the list from the allowed prime sets instead of testing each x."
        },
        "connect": {
          "label": "Including the powers",
          "task": "Check that 64, 81 and 49 are counted."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Count your list again by prime set and check that it totals 23."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2014-smt-advanced-5": {
    "practiceCard": "constructive-counting",
    "insight": "In each coordinate the three values are equal or are −1, 0, 1 in order. So the middle point is the midpoint, and each coordinate has 5 patterns.",
    "check": "5³=125 ordered patterns, minus 27 constant ones, gives 98, and halving for the order of the ends gives 49.",
    "diagnostic": {
      "question": "Which step in counting the collinear triples needs practice?",
      "choices": {
        "concept": {
          "label": "Building the count coordinate by coordinate",
          "task": "List the 5 allowed patterns for one coordinate and multiply over three coordinates.",
          "card": "constructive-counting"
        },
        "starting": {
          "label": "Choosing a method",
          "task": "Decide whether to count lines through the grid or ordered triples by coordinates."
        },
        "recognition": {
          "label": "The middle point",
          "task": "Explain why the middle of three collinear grid points here is always the midpoint."
        },
        "carelessness": {
          "label": "Removing equal points",
          "task": "Subtract the patterns in which all three points coincide."
        },
        "timing": {
          "label": "Counting lines by direction",
          "task": "The coordinate patterns count all directions at once."
        },
        "connect": {
          "label": "Correcting the order",
          "task": "Explain why each set of three points is counted exactly twice.",
          "card": "uniform-overcount"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Count the lines by type: 27 parallel to an axis, 18 face diagonals and 4 space diagonals."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2014-smt-advanced-6": {
    "practiceCard": "permutation-cycle-structure",
    "insight": "Fred reaches exactly the islands on his own cycle of the random permutation. The length of that cycle is equally likely to be any of 1 to 10.",
    "check": "The average cycle length is 5.5, so the probability is 5.5/10=11/20.",
    "diagnostic": {
      "question": "Which step in finding the probability needs practice?",
      "choices": {
        "concept": {
          "label": "Cycles of a permutation",
          "task": "Count the permutations of 10 elements in which a fixed element lies in a cycle of length ℓ.",
          "card": "permutation-cycle-structure"
        },
        "starting": {
          "label": "Modelling the teleporters",
          "task": "Explain why the teleporter rule describes a permutation of the islands."
        },
        "recognition": {
          "label": "Which islands are reachable",
          "task": "Describe the set of islands Fred can reach in terms of the permutation's cycles."
        },
        "carelessness": {
          "label": "Averaging over lengths",
          "task": "Combine P(length ℓ)=1/10 with P(package on the cycle)=ℓ/10."
        },
        "timing": {
          "label": "Simulating the walk",
          "task": "Count by cycle length instead of following the walk step by step."
        },
        "connect": {
          "label": "Setting up a recursion",
          "task": "Write the probability for n islands in terms of n−1 islands and check it at n=2."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check the formula (n+1)/(2n) for n=2 and n=3 by listing permutations."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2014-smt-advanced-7": {
    "practiceCard": "monovariant",
    "insight": "Reorder the circle by steps of 3, so the rule becomes 'flip a card next to a face-up card'. The face-up cards must stay one arc, so after the first flip each move takes an end of that arc.",
    "check": "After the first flip the face-up arc has 12 cards; 11 more flips at its two ends leave one card, giving 13·2¹¹.",
    "diagnostic": {
      "question": "Which step in counting the winning games needs practice?",
      "choices": {
        "concept": {
          "label": "Quantities that never decrease",
          "task": "Show that the number of arcs of face-up cards never decreases and that each arc keeps at least one card.",
          "card": "monovariant"
        },
        "starting": {
          "label": "Simplifying the rule",
          "task": "Relabel the cards so that cards 3 apart become neighbours.",
          "card": "bijection-method"
        },
        "recognition": {
          "label": "Seeing the single arc",
          "task": "Explain why splitting the face-up cards into two arcs loses the game."
        },
        "carelessness": {
          "label": "Counting the choices",
          "task": "Count the first flip and then the choices at each later flip, stopping when one card is left."
        },
        "timing": {
          "label": "Listing all sequences",
          "task": "Count choices per flip instead of listing sequences."
        },
        "connect": {
          "label": "Why ends only",
          "task": "Explain why a later flip in the interior of the arc cannot win."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check the same method on a circle of 5 cards with the neighbour rule, where it gives 5·2³."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2014-smt-advanced-8": {
    "practiceCard": "lcm-common-multiples",
    "insight": "a_n is the lcm of the products a_ia_{n−i}, so only the primes 2 and 3 appear, and their exponents can be tracked separately as maxima of sums.",
    "check": "a₄=lcm(a₁a₃, a₂a₂)=lcm(6, 4)=12=2²·3, matching ⌊4/2⌋=2 and ⌊4/3⌋=1.",
    "diagnostic": {
      "question": "Which step in finding a₂₀₁₄ needs practice?",
      "choices": {
        "concept": {
          "label": "Least common multiples",
          "task": "Explain why the smallest a_n divisible by every a_ia_{n−i} is their lcm.",
          "card": "lcm-common-multiples"
        },
        "starting": {
          "label": "Computing the first terms",
          "task": "Compute a₄ to a₈ by hand and factor them."
        },
        "recognition": {
          "label": "Separating the primes",
          "task": "Write the exponent of 2 in a_n as a maximum of sums of earlier exponents."
        },
        "carelessness": {
          "label": "Floor-function inequalities",
          "task": "Show ⌊i/2⌋+⌊(n−i)/2⌋≤⌊n/2⌋ and find when equality holds."
        },
        "timing": {
          "label": "Computing far into the sequence",
          "task": "Find the exponent pattern from a few terms and prove it instead."
        },
        "connect": {
          "label": "Proving the pattern",
          "task": "Use strong induction on n for both exponent formulas.",
          "card": "strong-induction"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check your formula against a₄ to a₈ computed directly."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2014-smt-advanced-9": {
    "practiceCard": "log-rules",
    "insight": "The leading digit is 9 when the fractional part of n·log 2 lies in [log 9, 1). Since 2¹⁰ is slightly above 10³, adding 10 to n shifts that fractional part up by only about 0.0103.",
    "check": "2⁵³=9007199254740992 begins with 9, while 2⁴³ begins with 8.",
    "diagnostic": {
      "question": "Which step in finding n needs practice?",
      "choices": {
        "concept": {
          "label": "Logarithms and leading digits",
          "task": "Write the leading digit of 2ⁿ in terms of the fractional part of n·log 2.",
          "card": "log-rules"
        },
        "starting": {
          "label": "Translating the condition",
          "task": "Write '2ⁿ begins with 9' as an inequality 9·10^k≤2ⁿ<10^{k+1}."
        },
        "recognition": {
          "label": "Using 2¹⁰≈10³",
          "task": "Explain why 2^{n+10} usually has the same leading digit as 2ⁿ for small n."
        },
        "carelessness": {
          "label": "Decimal estimates",
          "task": "Keep at least four decimal places of log 2 when multiplying by n."
        },
        "timing": {
          "label": "Computing powers one by one",
          "task": "Group n by residue mod 10 instead of computing every power of 2."
        },
        "connect": {
          "label": "Checking the other residues",
          "task": "Show that residues other than 3 need more than 50 steps."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Compute 2⁵³ or its logarithm to confirm the leading digit."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2014-smt-advanced-10": {
    "practiceCard": "number-of-divisors",
    "insight": "Divisibility pairs map to divisibility pairs and there are equally many of each, so the permutation preserves divisibility both ways. Primes can only move among primes with the same number of multiples up to 50.",
    "check": "17, 19 and 23 each have exactly two multiples up to 50, and 29 to 47 each have one; the remaining primes are fixed.",
    "diagnostic": {
      "question": "Which step in counting the permutations needs practice?",
      "choices": {
        "concept": {
          "label": "Counting divisors",
          "task": "Explain why p_n must have the same number of divisors as n.",
          "card": "number-of-divisors"
        },
        "starting": {
          "label": "Getting the reverse implication",
          "task": "Count the pairs (m,n) with m|n and explain why the map on pairs is a bijection."
        },
        "recognition": {
          "label": "Primes and multiples",
          "task": "Group the primes up to 50 by the number of their multiples up to 50."
        },
        "carelessness": {
          "label": "Composites follow their primes",
          "task": "Explain why 34 must go to 2·p₁₇ once 17 goes to p₁₇.",
          "card": "fundamental-theorem-arithmetic"
        },
        "timing": {
          "label": "Testing permutations directly",
          "task": "Work out which numbers can move before counting anything."
        },
        "connect": {
          "label": "Checking the free classes",
          "task": "Confirm that swapping 29 and 31 and swapping 17 with 19 together with 34 and 38 keep every divisibility."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check your count by listing which numbers can move and why the rest are fixed."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-geometry-9": {
    "practiceCard": "mass-points",
    "insight": "Symmetry puts X and Y on the segment joining the midpoints of AB and CD. In each symmetric cross-section the incenters divide the bisectors in known ratios, and mass points locate X and Y on that segment.",
    "check": "MX=(5/12)MN and MY=(4/9)MN, so XY=MN/36. With MN=√35/2 this is √35/72, not 35/72.",
    "diagnostic": {
      "question": "Which step in finding XY needs practice?",
      "choices": {
        "concept": {
          "label": "Placing masses on a triangle",
          "task": "In triangle ABN, choose masses on B and N that balance at the point dividing BN in the ratio 10:7, then find where the cevians meet NM.",
          "card": "mass-points"
        },
        "starting": {
          "label": "Using the symmetry",
          "task": "Explain why the lines through A and B both lie in plane ABN, and why their intersection lies on MN."
        },
        "recognition": {
          "label": "Locating an incenter on a bisector",
          "task": "Use the angle bisector theorem to show the incenter of ACD divides AN in the ratio (AC+AD):CD.",
          "card": "angle-bisector-theorem"
        },
        "carelessness": {
          "label": "Finding MN",
          "task": "Compute CM in triangle ABC first, then MN in the isosceles triangle CMD.",
          "card": "pythagorean-theorem"
        },
        "timing": {
          "label": "Coordinates in space",
          "task": "Replace three-dimensional coordinates with two planar mass-point computations along MN."
        },
        "connect": {
          "label": "Subtracting the two positions",
          "task": "Measure both MX and MY from M before subtracting."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "If you used coordinates, put M at the origin with AB on an axis and check that MN=√35/2."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-general-5": {
    "practiceCard": "quadrilateral-diagonal-area",
    "insight": "A rhombus has area half the product of its diagonals, and its diagonals bisect each other at right angles. Each side is the hypotenuse of a right triangle whose legs are half-diagonals.",
    "check": "Diagonals 6 and 12 give area 36. Half-diagonals 3 and 6 give the side 3√5, so the perimeter is 12√5.",
    "diagnostic": {
      "question": "Which step in finding the rhombus perimeter needs practice?",
      "choices": {
        "concept": {
          "label": "Area from the diagonals",
          "task": "Write the area of a rhombus with diagonals d and 2d, and solve for d.",
          "card": "quadrilateral-diagonal-area"
        },
        "starting": {
          "label": "Naming the diagonals",
          "task": "Let the shorter diagonal be d and write the longer one in terms of d."
        },
        "recognition": {
          "label": "Using perpendicular diagonals",
          "task": "Draw the four right triangles formed by the diagonals and label their legs."
        },
        "carelessness": {
          "label": "Halving the diagonals",
          "task": "Use half of each diagonal, 3 and 6, as the legs of the right triangle.",
          "card": "pythagorean-theorem"
        },
        "timing": {
          "label": "Using angles or trigonometry",
          "task": "Skip the angles: the half-diagonals give the side directly."
        },
        "connect": {
          "label": "From side to perimeter",
          "task": "Multiply the side 3√5 by four."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check your perimeter: a quarter of it is the side, and its square should be 3²+6²."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-algebra-6": {
    "practiceCard": "quadratic-formula",
    "insight": "No rational root exists, so look for two quadratic factors. The even-degree terms factor as (x²−2)(x²−3), and the odd-degree terms are −x(x²−2).",
    "check": "The root (1+√13)/2 satisfies x²=x+3 and is about 2.30, larger than √2.",
    "diagnostic": {
      "question": "Which step in finding the largest root needs practice?",
      "choices": {
        "concept": {
          "label": "Factoring a quartic into quadratics",
          "task": "Write the quartic as (x²+ax+b)(x²+cx+d) and match coefficients, starting from bd=6 and a+c=−1."
        },
        "starting": {
          "label": "Separating even and odd terms",
          "task": "Collect x⁴−5x²+6 and −x³+2x separately and factor each one."
        },
        "recognition": {
          "label": "Spotting the common factor",
          "task": "Factor −x³+2x completely and compare its factors with those of x⁴−5x²+6."
        },
        "carelessness": {
          "label": "Solving the second quadratic",
          "task": "Apply the quadratic formula to x²−x−3 and check that the discriminant is 13.",
          "card": "quadratic-formula"
        },
        "timing": {
          "label": "Testing rational roots too long",
          "task": "Evaluate the quartic once at each of ±1, ±2, ±3, ±6; when none is a root, switch to quadratic factors."
        },
        "connect": {
          "label": "Comparing the four roots",
          "task": "Show that (1+√13)/2 exceeds 2, and therefore exceeds √2."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check your proposed root r by verifying r²=2 or r²=r+3, then test whether any other root is larger."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-algebra-7": {
    "practiceCard": "inverse-function-properties",
    "insight": "Read the left side as f(f(13)) for the increasing function f(a)=∛(20x+a). An increasing function returns to 13 after two steps only if it fixes 13.",
    "check": "With x=546/5, 20x=2184. The inner root is ∛2197=13, and so is the outer one.",
    "diagnostic": {
      "question": "Which step in solving the nested cube-root equation needs practice?",
      "choices": {
        "concept": {
          "label": "Using monotonicity",
          "task": "Show that if f is increasing and f(a)>a, then f(f(a))>a. Write the matching argument for f(a)<a.",
          "card": "inverse-function-properties"
        },
        "starting": {
          "label": "Naming the repeated structure",
          "task": "Write the left side as f(f(13)) for a function f that depends on x. Which number is fed in twice?"
        },
        "recognition": {
          "label": "Seeing the fixed point",
          "task": "Assume the inner cube root equals 13 and check whether the outer equation then holds."
        },
        "carelessness": {
          "label": "Cubing 13",
          "task": "Compute 13³=2197, then subtract 13 and divide by 20."
        },
        "timing": {
          "label": "Cubing twice",
          "task": "Avoid expanding (2197−20x)³. Compare the inner radical with 13 first."
        },
        "connect": {
          "label": "Proving uniqueness",
          "task": "Explain why the left side increases strictly with x, so the equation has at most one real solution."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Substitute your value of x and evaluate the inner and outer cube roots separately."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-algebra-8": {
    "practiceCard": "proportion-properties",
    "insight": "Subtract each part of the left fraction from the matching part on the right. Both differences equal x²+x+1, which is never zero.",
    "check": "The quadratic 3x²+11x+5 has discriminant 61>0, so both roots count and their sum is −11/3.",
    "diagnostic": {
      "question": "Which step in summing the real solutions needs practice?",
      "choices": {
        "concept": {
          "label": "Using equal ratios",
          "task": "Show that a/b=(a+h)/(b+h), with nonzero denominators, forces h=0 or a=b.",
          "card": "proportion-properties"
        },
        "starting": {
          "label": "Comparing the four quadratics",
          "task": "Subtract the left numerator from the right numerator, and the left denominator from the right denominator."
        },
        "recognition": {
          "label": "Seeing that the difference is positive",
          "task": "Complete the square in x²+x+1 to show it is positive for every real x."
        },
        "carelessness": {
          "label": "Forming the final quadratic",
          "task": "Subtract x²+4x+12 from 4x²+15x+17 term by term."
        },
        "timing": {
          "label": "Expanding the quartic",
          "task": "Before cross-multiplying, look for one quadratic added to both the top and the bottom."
        },
        "connect": {
          "label": "Checking the roots are real",
          "task": "Compute the discriminant of the final quadratic, then confirm that both denominators have negative discriminants.",
          "card": "vietas-quadratic"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "If you cross-multiplied fully, factor the resulting quartic as (x²+x+1)(3x²+11x+5) and keep only the real roots."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-algebra-9": {
    "practiceCard": "antisymmetric-factorization",
    "insight": "The fraction sum is a polynomial in disguise: it equals a²+b²+c²+ab+bc+ca. Then use the pairwise sums, each twice a single radical.",
    "check": "a+b=2√7, b+c=2√3 and c+a=2√5. Half the sum of their squares is (28+12+20)/2=30.",
    "diagnostic": {
      "question": "Which step in evaluating the symmetric fraction sum needs practice?",
      "choices": {
        "concept": {
          "label": "Factoring the alternating numerator",
          "task": "Show that a⁴(b−c)−b⁴(a−c)+c⁴(a−b) vanishes when a=b, then divide it by (a−b)(a−c)(b−c).",
          "card": "antisymmetric-factorization"
        },
        "starting": {
          "label": "Combining the three fractions",
          "task": "Rewrite each denominator using the factors (a−b), (a−c) and (b−c), tracking the signs."
        },
        "recognition": {
          "label": "Rewriting with pairwise sums",
          "task": "Express a²+b²+c²+ab+bc+ca using (a+b)², (b+c)² and (c+a)².",
          "card": "symmetric-polynomial-strategies"
        },
        "carelessness": {
          "label": "Squaring the radical sums",
          "task": "Compute a+b, b+c and c+a before squaring anything."
        },
        "timing": {
          "label": "Expanding fourth powers",
          "task": "Test the identity on a=0, b=1, c=2 instead of expanding a⁴ with radicals."
        },
        "connect": {
          "label": "Checking the denominators",
          "task": "Confirm that a, b and c are distinct, so the original expression is defined."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Compute a+b+c and ab+bc+ca, then form (a+b+c)²−(ab+bc+ca)."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-geometry-3": {
    "practiceCard": "area-by-pieces",
    "insight": "The corner piece lies between the 30° and 60° radii. Take that sector and remove the two triangles that join the center to the cut corner (1,1).",
    "check": "π/3+1−√3≈0.315. Four squares, eight edge pieces of about 0.913 and four corner pieces should total 4π.",
    "diagnostic": {
      "question": "Which step in finding the smallest pizza piece needs practice?",
      "choices": {
        "concept": {
          "label": "Splitting the piece into a sector and triangles",
          "task": "Draw the radii to (√3,1) and (1,√3) and list the regions between them.",
          "card": "area-by-pieces"
        },
        "starting": {
          "label": "Setting up the cuts",
          "task": "Place the center at the origin and write the six cut lines. Which pieces are congruent?"
        },
        "recognition": {
          "label": "Finding the arc endpoints",
          "task": "Intersect x=1 with x²+y²=4 and read the angle from the 30-60-90 triangle.",
          "card": "special-right-triangles"
        },
        "carelessness": {
          "label": "Computing the triangle areas",
          "task": "Use the segment from (1,1) to (√3,1) as the base of the triangle with the origin; its height is 1."
        },
        "timing": {
          "label": "Integrating along the arc",
          "task": "Replace the integral with a sector minus triangles, using the angles 30° and 60°."
        },
        "connect": {
          "label": "Confirming it is the smallest",
          "task": "Find the 120° segment above y=1 and subtract two corner pieces to get the edge pieces.",
          "card": "circular-segment"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that four squares, eight edge pieces and four corner pieces with your areas total 4π."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-geometry-5": {
    "practiceCard": "inscribed-angle-theorem",
    "insight": "Angle PEQ is inscribed in the circle through P, Q and E, so it is largest when that circle is smallest. The smallest such circle that reaches another side touches AD and BC.",
    "check": "Power of the point A: AE²=AP·AQ=(1/2)(3/2)=3/4. So AE=√3/2 and the area is √3/4, not 3/4.",
    "diagnostic": {
      "question": "Which step in maximizing angle PEQ needs practice?",
      "choices": {
        "concept": {
          "label": "Relating the angle to the circle",
          "task": "For the fixed chord PQ, explain why the inscribed angle on the major arc grows as the radius shrinks.",
          "card": "inscribed-angle-theorem"
        },
        "starting": {
          "label": "Choosing the side for E",
          "task": "Compare E at the midpoint of CD with E on side AD. Which gives the larger angle?"
        },
        "recognition": {
          "label": "Seeing the tangent circle",
          "task": "Find the circle through P and Q that is tangent to AD. Where does it touch AD?",
          "card": "tangent-facts"
        },
        "carelessness": {
          "label": "Keeping the square root",
          "task": "Take the square root of AE²=3/4 before multiplying by PQ/2.",
          "card": "power-of-a-point"
        },
        "timing": {
          "label": "Optimizing with calculus",
          "task": "Replace the derivative of the angle along AD with the tangency condition AE²=AP·AQ.",
          "card": "power-of-a-point"
        },
        "connect": {
          "label": "Ruling out side CD",
          "task": "Show that a circle through P and Q with radius at most 1 cannot reach side CD."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Compute tan∠PEQ at your point E and compare it with √3/3, its value at E=(0,√3/2)."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-geometry-6": {
    "practiceCard": "tangent-facts",
    "insight": "A is outside both circles and AT is tangent to both, so the tangent lengths from A along AD, AT and AB are equal. That gives the rectangle's height in terms of r.",
    "check": "With r=(3−√5)/2≈0.382 the height is 3−r≈2.618, and the distance between the centers is √5(1−r)=1+r≈1.382.",
    "diagnostic": {
      "question": "Which step in finding the radius of circle P needs practice?",
      "choices": {
        "concept": {
          "label": "Equal tangent lengths",
          "task": "From A, mark the tangency points on AD and AB. Which segments equal AT?",
          "card": "tangent-facts"
        },
        "starting": {
          "label": "Placing the centers",
          "task": "With A at the origin and an unknown height h, write the centers of both circles."
        },
        "recognition": {
          "label": "Using the shared tangent at T",
          "task": "Explain why a line through A tangent to both circles at T gives A equal tangent lengths to each circle."
        },
        "carelessness": {
          "label": "Distance between the centers",
          "task": "Compute the horizontal and vertical offsets between the centers before squaring; the circles are externally tangent.",
          "card": "tangent-circles"
        },
        "timing": {
          "label": "Solving for h and r together",
          "task": "Eliminate h at once with h−1=2−r, then solve one equation in r."
        },
        "connect": {
          "label": "Choosing the valid root",
          "task": "Check which root of √5|1−r|=1+r leaves circle P inside the rectangle."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check your radius r by computing h=3−r and the distance between the two centers."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-geometry-7": {
    "practiceCard": "parallel-lines-distance",
    "insight": "CD lies on a line y=x+c parallel to AB. Set the chord length cut from the parabola equal to the distance between the two parallel lines.",
    "check": "c=−2 gives side √18 and c=−6 gives side √50, so the areas are 18 and 50.",
    "diagnostic": {
      "question": "Which step in finding the possible square areas needs practice?",
      "choices": {
        "concept": {
          "label": "Distance between parallel lines",
          "task": "Find the distance between y=x+4 and y=x+c.",
          "card": "parallel-lines-distance"
        },
        "starting": {
          "label": "Parametrizing side CD",
          "task": "Explain why CD has slope 1, then write its line with one unknown intercept."
        },
        "recognition": {
          "label": "Chord length from Vieta",
          "task": "Use the sum and product of the roots of y²−y+c=0 to find (y₁−y₂)².",
          "card": "vietas-quadratic"
        },
        "carelessness": {
          "label": "Converting a height difference to a length",
          "task": "For two points on a line of slope 1, compare their difference in y with the length of the segment."
        },
        "timing": {
          "label": "Solving for C and D separately",
          "task": "Work with the difference of the roots instead of finding each point on the parabola."
        },
        "connect": {
          "label": "Keeping both squares",
          "task": "Check that both values of c give two real intersection points and a genuine square."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "From your area, recover c using side²=2(1−4c), then check the distance between the lines."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-geometry-8": {
    "practiceCard": "ptolemy-equilateral",
    "insight": "For P on the arc opposite B, BP=AP+PC. Square it and use the 120° law of cosines in triangle APC.",
    "check": "AP+PC=√46 and AP·PC=10 give the discriminant 46−40>0, so such a P exists.",
    "diagnostic": {
      "question": "Which step in finding BP needs practice?",
      "choices": {
        "concept": {
          "label": "Ptolemy for an equilateral triangle",
          "task": "Apply Ptolemy's theorem to ABCP and divide by the common side length.",
          "card": "ptolemy-equilateral"
        },
        "starting": {
          "label": "Choosing triangle APC",
          "task": "Find angle APC from the inscribed angle ABC."
        },
        "recognition": {
          "label": "Linking the sum and the product",
          "task": "Rewrite AP²+PC²+AP·PC in terms of AP+PC and AP·PC.",
          "card": "law-cosines-60-120"
        },
        "carelessness": {
          "label": "Sign of the cosine term",
          "task": "Evaluate cos 120° before writing the law of cosines for AC²."
        },
        "timing": {
          "label": "Using coordinates",
          "task": "Replace coordinates for P with the two synthetic facts BP=AP+PC and ∠APC=120°."
        },
        "connect": {
          "label": "Checking that P exists",
          "task": "Find the largest possible AP·PC on the arc and compare it with 10."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Use your BP to find AP+PC, then check that AP²+PC²+AP·PC=36 with AP·PC=10."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-general-13": {
    "practiceCard": "turn-based-games",
    "insight": "Red's third point must block Blue's two points, so place it between them where it also starts two red lines. One blue point cannot block both.",
    "check": "Red's third move is forced to block, so Red cannot win in three. The fork completes on Red's fourth move.",
    "diagnostic": {
      "question": "Which step in the plane tic-tac-toe strategy needs practice?",
      "choices": {
        "concept": {
          "label": "Forced moves",
          "task": "After each move, list every immediate threat for both players. Which replies are forced?",
          "card": "turn-based-games"
        },
        "starting": {
          "label": "Proving three moves are not enough",
          "task": "After r₁ and r₂, where must Blue play, and why can no third red point then win?"
        },
        "recognition": {
          "label": "Blocking and forking at once",
          "task": "Place r₃ strictly between b₁ and b₂. Which two red lines does it start?"
        },
        "carelessness": {
          "label": "Placing r₂ carefully",
          "task": "Explain what goes wrong if r₂ lies on the line through r₁ and b₁."
        },
        "timing": {
          "label": "Searching many positions",
          "task": "Use the forced replies to reduce the game to a single line of play."
        },
        "connect": {
          "label": "Checking Blue cannot block both",
          "task": "Show that the two open segments from r₃ to r₁ and to r₂ share only r₃."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "For your claimed number of moves, give Blue's best reply after each red move and check whether Red still wins."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-general-22": {
    "practiceCard": "permutations-combinations",
    "insight": "A smaller element m in S would give a competent subset of size m. So S is n together with n−1 elements, all larger than n.",
    "check": "The counts for n=1,…,5 are 1, 8, 21, 20 and 5, which sum to 55.",
    "diagnostic": {
      "question": "Which step in counting minimally competent subsets needs practice?",
      "choices": {
        "concept": {
          "label": "Characterizing minimal sets",
          "task": "Show that a competent set containing some m<n has a competent proper subset of size m."
        },
        "starting": {
          "label": "Testing small sizes",
          "task": "List the minimally competent subsets of sizes 1 and 2 and look for a pattern."
        },
        "recognition": {
          "label": "Proving the converse",
          "task": "If every other element exceeds n, explain why no proper subset contains its own size."
        },
        "carelessness": {
          "label": "Evaluating the binomial sum",
          "task": "Compute C(10−n, n−1) for each n, stopping when n−1 exceeds 10−n.",
          "card": "permutations-combinations"
        },
        "timing": {
          "label": "Listing subsets",
          "task": "Replace a list of subsets with one binomial coefficient for each size n."
        },
        "connect": {
          "label": "Seeing the Fibonacci pattern",
          "task": "Compare the sum with the shallow diagonals of Pascal's triangle."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Recount by size: for each n, count the choices of the other n−1 elements, then compare the totals."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-general-25": {
    "practiceCard": "permutations-combinations",
    "insight": "Count the left block freely, then choose only which numbers go in each right-hand row. Each left row sends t numbers to one other row and 3−t to the remaining row.",
    "check": "56=C(3,0)³+C(3,1)³+C(3,2)³+C(3,3)³. In 9!·56·6³ the powers of two contribute 7+3+3.",
    "diagnostic": {
      "question": "Which step in finding the power of two needs practice?",
      "choices": {
        "concept": {
          "label": "Separating sets from orders",
          "task": "First choose the set of numbers in each right-hand row, then multiply by the orders within each row.",
          "card": "permutations-combinations"
        },
        "starting": {
          "label": "Fixing the left block",
          "task": "Explain why every arrangement of the left block allows the same number of completions."
        },
        "recognition": {
          "label": "Counting the row partitions",
          "task": "Record how many numbers from each left row go to each right row in a 3×3 table with zero diagonal.",
          "card": "casework-method"
        },
        "carelessness": {
          "label": "Valuation of 9!",
          "task": "Add ⌊9/2⌋, ⌊9/4⌋ and ⌊9/8⌋.",
          "card": "legendres-formula"
        },
        "timing": {
          "label": "Computing N exactly",
          "task": "Track only the powers of two in each factor instead of multiplying N out."
        },
        "connect": {
          "label": "Including the row orders",
          "task": "Count the orders of the three numbers in each of the three right-hand rows."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "If you counted the partitions another way, check that the number of right-hand row sets is 56."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-advanced-5": {
    "practiceCard": "geometric-distribution",
    "insight": "Once the first flip is known, Matt is waiting for the other face. That wait is geometric, with mean the reciprocal of its probability.",
    "check": "1+1/16+16=273/16≈17.06. The rare head dominates the expected count.",
    "diagnostic": {
      "question": "Which step in the expected number of flips needs practice?",
      "choices": {
        "concept": {
          "label": "Geometric waiting times",
          "task": "Find the expected number of flips until the first head when each flip is a head with probability 1/17.",
          "card": "geometric-distribution"
        },
        "starting": {
          "label": "Conditioning on the first flip",
          "task": "Split by the first flip and write the expected number of remaining flips in each case.",
          "card": "total-expectation"
        },
        "recognition": {
          "label": "Waiting for the other face",
          "task": "After a first tail, which outcome ends the process, and with what probability on each flip?"
        },
        "carelessness": {
          "label": "Matching probabilities to cases",
          "task": "Pair the probability of a first head with the wait for a tail, not with the wait for a head."
        },
        "timing": {
          "label": "Summing an infinite series",
          "task": "Replace the series over run lengths with the mean 1/p of a geometric wait."
        },
        "connect": {
          "label": "Counting the first flip",
          "task": "Add the first flip to the expected waiting time in each case."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Set up equations for the expected number of flips remaining after a head and after a tail, then solve them."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-advanced-6": {
    "practiceCard": "fundamental-theorem-arithmetic",
    "insight": "Clearing denominators gives bx(k−y)=y², so b divides y². That is impossible for a squarefree b, and a repeated prime p gives the digits y=b/p and x=b/p².",
    "check": "There are 61 squarefree integers from 1 to 100, so 100−61=39 are not squarefree.",
    "diagnostic": {
      "question": "Which step in counting neat bases needs practice?",
      "choices": {
        "concept": {
          "label": "Divisibility from prime factorizations",
          "task": "Show that if b is squarefree and b divides y², then b divides y.",
          "card": "fundamental-theorem-arithmetic"
        },
        "starting": {
          "label": "Clearing the fractions",
          "task": "Multiply x+y/b=kx/y by by and collect the terms containing k."
        },
        "recognition": {
          "label": "Building the digits",
          "task": "For b=12, use p=2 to find digits x and y that work, and check the multiple."
        },
        "carelessness": {
          "label": "Inclusion–exclusion overlaps",
          "task": "Count the integers up to 100 divisible by 4, 9, 25 or 49, subtracting the multiples of 36 and of 100.",
          "card": "inclusion-exclusion"
        },
        "timing": {
          "label": "Testing bases one at a time",
          "task": "Find the condition on b first, then count all bases at once."
        },
        "connect": {
          "label": "Checking the digits are valid",
          "task": "Confirm that x=b/p² and y=b/p both lie strictly between 0 and b."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Test your criterion on b=6 and b=8: one is neat and the other is not."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-advanced-7": {
    "practiceCard": "gamblers-ruin",
    "insight": "This is a fair random walk between the absorbing keys 1 and 88. The chance of reaching the top first is the fraction of the distance already covered from the bottom.",
    "check": "Middle C is 39 steps above key 1 and 48 steps below key 88: 39/(39+48)=13/29.",
    "diagnostic": {
      "question": "Which step in the piano walk probability needs practice?",
      "choices": {
        "concept": {
          "label": "Fair gambler's ruin",
          "task": "For a fair walk from i between 0 and N, show that the probability of reaching N first is i/N.",
          "card": "gamblers-ruin"
        },
        "starting": {
          "label": "Defining states",
          "task": "Let aᵢ be the probability of reaching the top first from key i. Write the equation for aᵢ.",
          "card": "states-recursion-prob"
        },
        "recognition": {
          "label": "Seeing a linear solution",
          "task": "Show that aᵢ=(aᵢ₋₁+aᵢ₊₁)/2 makes consecutive differences equal."
        },
        "carelessness": {
          "label": "Counting the steps",
          "task": "Count the steps from key 40 down to key 1 and up to key 88."
        },
        "timing": {
          "label": "Following paths",
          "task": "Use the linear solution with boundary values 0 and 1 instead of tracking paths."
        },
        "connect": {
          "label": "Simplifying the fraction",
          "task": "Reduce 39/87 by the common factor 3."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check your probability p with the fair-game balance 88p+1·(1−p)=40."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-algebra-1": {
    "practiceCard": "average-speed",
    "insight": "Average speed is total distance over total time, not the average of the speeds. Work with the time budget for the four laps.",
    "check": "With 1-mile laps: 4/10 hour allowed, 1/3 hour used, so 1/15 hour remains for the last mile.",
    "diagnostic": {
      "question": "Which step in finding the last-lap speed needs practice?",
      "choices": {
        "concept": {
          "label": "Average speed",
          "task": "Compute the time needed to cover 4 miles at an average of 10 mph.",
          "card": "average-speed"
        },
        "starting": {
          "label": "Choosing a lap length",
          "task": "Let one lap be d miles, or simply 1 mile, and write the time for each part."
        },
        "recognition": {
          "label": "Using the time remaining",
          "task": "Subtract the time already spent from the total time allowed."
        },
        "carelessness": {
          "label": "Averaging the speeds",
          "task": "Explain why (9+9+9+v)/4=10 does not describe this situation."
        },
        "timing": {
          "label": "Working with several unknowns",
          "task": "Fix the lap length at 1 mile so that only the speed is unknown."
        },
        "connect": {
          "label": "Converting time to speed",
          "task": "Divide the last lap's distance by the time that remains."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check your speed v: four miles in 3/9+1/v hours should give exactly 10 mph."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-algebra-2": {
    "practiceCard": "first-order-recurrence",
    "insight": "Track the amount at dawn: aₙ₊₁=1.1(aₙ−x). The tree lasts forever exactly when its starting 10 pounds is at least the fixed point 11x.",
    "check": "At x=10/11 the tree has 10−10/11=100/11 pounds after the bird eats and 1.1·100/11=10 pounds the next dawn.",
    "diagnostic": {
      "question": "Which step in finding the largest sustainable x needs practice?",
      "choices": {
        "concept": {
          "label": "Fixed point of a recurrence",
          "task": "Find L with L=1.1(L−x), then write aₙ−L in terms of a₀−L.",
          "card": "first-order-recurrence"
        },
        "starting": {
          "label": "Writing one day's update",
          "task": "Express the next dawn's amount in terms of today's dawn amount and x.",
          "card": "percent-change"
        },
        "recognition": {
          "label": "Comparing with the start",
          "task": "Explain why ending a day with less than 10 pounds makes every later day worse."
        },
        "carelessness": {
          "label": "Order of eating and growth",
          "task": "Subtract x before applying the 10% increase."
        },
        "timing": {
          "label": "Simulating several days",
          "task": "Replace day-by-day computation with the closed form 1.1ⁿ(10−11x)."
        },
        "connect": {
          "label": "Proving the maximum",
          "task": "Show that any x larger than 10/11 eventually leaves fewer than x pounds for the bird."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Test your x over two days: does the dawn amount stay at 10, fall or rise?"
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2013-smt-advanced-1": {
    "practiceCard": "calendar-problems",
    "insight": "Count the one-digit-month readings first: they are the days of January through September. Every two-digit-month reading 1bc is also a valid January date.",
    "check": "January to September has 365 minus the 92 days of October, November and December: 273.",
    "diagnostic": {
      "question": "Which step in counting three-digit dates needs practice?",
      "choices": {
        "concept": {
          "label": "Summing month lengths",
          "task": "Add the days in months 1 through 9 of 2013, a common year.",
          "card": "calendar-problems"
        },
        "starting": {
          "label": "Splitting the two readings",
          "task": "List the conditions on a, b and c for a one-digit month and for a two-digit month."
        },
        "recognition": {
          "label": "Seeing the overlap",
          "task": "Check whether 1bc, with b in {0,1,2} and c from 1 to 9, is always a valid January date."
        },
        "carelessness": {
          "label": "Days written with a zero",
          "task": "Check that a day such as 05 has b=0, while a day of 0 is not allowed."
        },
        "timing": {
          "label": "Listing integers",
          "task": "Count whole months at once instead of writing out the integers."
        },
        "connect": {
          "label": "Avoiding double counting",
          "task": "Count integers, not readings: 121 has two readings but counts once.",
          "card": "casework-method"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Count the integers that begin with 1 separately and check that there are 31 of them."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-geometry-5": {
    "practiceCard": "law-of-sines",
    "insight": "Express DE/EC by bisecting the small isosceles triangle. Express AB/BC using the sine law in the original triangle, keeping track of which angle is opposite each side.",
    "check": "The two equal angles in DEC are the base angles. After finding C, subtract it from 180° and divide by two.",
    "diagnostic": {
      "question": "Which step in finding the base angle DEC needs practice?",
      "choices": {
        "concept": {
          "label": "Identifying the equal sides",
          "task": "Match the equal angles at D and E with their opposite sides, then drop the perpendicular from C to the base.",
          "card": "isosceles-triangle"
        },
        "starting": {
          "label": "Using the given side ratio",
          "task": "In triangle ABC match AB with angle C and BC with angle A before applying the sine law.",
          "card": "law-of-sines"
        },
        "recognition": {
          "label": "Simplifying the angle equation",
          "task": "Expand sin C with the half-angle double-angle identity and cancel the positive common factor."
        },
        "carelessness": {
          "label": "Selecting the obtuse branch",
          "task": "Compare the ranges of A and 90°+C/2, and use injectivity of sine on that interval."
        },
        "timing": {
          "label": "Finding C before the requested angle",
          "task": "Combine A=90°+C/2 with the angle sum in ABC, then return to the small isosceles triangle.",
          "card": "angle-chasing"
        },
        "connect": {
          "label": "Checking the result against the givens",
          "task": "Verify that C=10° gives an obtuse A and that both sides of the original ratio coincide."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check the three angles in ABC and the three in DEC separately; the requested angle is at E."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-geometry-4": {
    "practiceCard": "similar-figures-ratios",
    "insight": "The three squares share a circumcircle. Their sides already give the apothem of the inner dodecagon; compare it with the apothem of the outer one.",
    "check": "The contained area ratio must be positive and below one. Check that 4−2√3 satisfies both bounds.",
    "diagnostic": {
      "question": "Which step in comparing the dodecagon areas needs practice?",
      "choices": {
        "concept": {
          "label": "Identifying the intersection polygon",
          "task": "Rotate the three-square configuration by 30°. Track the twelve supporting lines and their common distance from the center.",
          "card": "regular-dodecagon"
        },
        "starting": {
          "label": "Finding the square apothem",
          "task": "Take the right triangle from the common center to a square vertex and a side midpoint. Express the apothem in terms of R."
        },
        "recognition": {
          "label": "Finding the outer apothem",
          "task": "Bisect a 30° central angle of the original dodecagon and find the perpendicular distance to a side."
        },
        "carelessness": {
          "label": "Comparing area instead of length",
          "task": "Decide which apothem belongs in the numerator, and square the linear ratio.",
          "card": "similar-figures-ratios"
        },
        "timing": {
          "label": "Simplifying the half-angle expression",
          "task": "Apply 2cos²15°=1+cos30° before rationalizing the final denominator."
        },
        "connect": {
          "label": "Checking the sign and scale",
          "task": "Compare both apothems with R, then use containment to check whether your final area ratio is plausible."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check whether the square of your side-length ratio agrees with 1/(1+cos30°)."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2015-pumac-division-a-number-theory-8": {
    "practiceCard": "legendres-formula",
    "insight": "Translate the digit sums into valuations of one binomial coefficient. Modulo four, an odd integer remembers whether its prime factors congruent to three occur an even or odd total number of times.",
    "check": "Both endpoint binomial coefficients equal one. The problem excludes x=0 and x=n, so remove two after counting the full row.",
    "diagnostic": {
      "question": "Which part of counting the qualifying digit sums needs practice?",
      "choices": {
        "concept": {
          "label": "Recognizing the binomial valuation",
          "task": "Apply Legendre’s formula to n!, x! and (n−x)!, then subtract the three valuations.",
          "card": "legendres-formula"
        },
        "starting": {
          "label": "Showing every coefficient is odd",
          "task": "Write n as 2015 ones in binary. Compare the digits of x and n−x and check for carries.",
          "card": "digit-sum-carries"
        },
        "recognition": {
          "label": "Interpreting the modulus four",
          "task": "Separate odd primes congruent to 1 and to 3 modulo 4 and determine each contribution to the digit-sum expression."
        },
        "carelessness": {
          "label": "Pairing consecutive binomial coefficients",
          "task": "Use the ratio of entries at indices 2j+1 and 2j. Show why its odd denominator is invertible modulo 4.",
          "card": "binomial-theorem"
        },
        "timing": {
          "label": "Handling the endpoints",
          "task": "Count pairs starting with indices 0,2,…,n−1, then inspect the first and last entries against the requested x range."
        },
        "connect": {
          "label": "Reducing the final power",
          "task": "Use the coprime factors 8 and 125 to justify replacing exponent 2014 by 14 modulo 1000."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Test the adjacent-pair rule on row n=7 and count the qualifying interior indices before generalizing."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2015-pumac-division-a-number-theory-7": {
    "practiceCard": "primitive-roots",
    "insight": "The exponents coprime to 72 are exactly 1 and 5 modulo 6. Group them before trying to sum the powers of individual primitive roots.",
    "check": "If k is a multiple of 12 the geometric ratio is one. Check its sum separately before using the usual geometric quotient.",
    "diagnostic": {
      "question": "Which step in counting the admissible exponents needs practice?",
      "choices": {
        "concept": {
          "label": "Parametrizing primitive roots",
          "task": "Fix one generator modulo 73. Determine exactly which of its powers remain generators.",
          "card": "primitive-roots"
        },
        "starting": {
          "label": "Listing the exponents efficiently",
          "task": "Use the prime factors of 72 and write both surviving arithmetic progressions from 0 through 71."
        },
        "recognition": {
          "label": "Summing the repeated ratio",
          "task": "Factor h+h⁵ from the two progressions and sum the powers of h⁶ modulo 73 when h⁶≠1.",
          "card": "geometric-series"
        },
        "carelessness": {
          "label": "Dividing by zero in the exceptional case",
          "task": "When h⁶=1 compute the geometric sum directly and determine the possible order of h⁴."
        },
        "timing": {
          "label": "Testing every k",
          "task": "Translate h⁶=1 into a divisibility condition on 6k using the order of the fixed generator."
        },
        "connect": {
          "label": "Counting the strict upper endpoint",
          "task": "Count eligible positive k among 1 through 2014 after removing multiples of 12."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check separately k=1 and k=12 before using your criterion for the full range."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2022-bmt-algebra-10": {
    "practiceCard": "vietas-general",
    "insight": "The same three fractions occur in pairs. Name them first and expand their pair-sum product before imposing the Vieta relations.",
    "check": "Verify p(q−1)+r(p−1)=−q(r−1) directly from pq+qr+rp=p+q+r. This single cancellation handles the other two by cycling.",
    "diagnostic": {
      "question": "Which part of simplifying the cyclic root expression needs practice?",
      "choices": {
        "concept": {
          "label": "Reading both Vieta sums",
          "task": "Compute the sum of the roots, sum of their pair products and product of all three roots. Check their signs.",
          "card": "vietas-general"
        },
        "starting": {
          "label": "Identifying the repeated fractions",
          "task": "Replace 2022 minus a root by the sum of the other two roots. Give names to the three resulting fractions."
        },
        "recognition": {
          "label": "Expanding the pair-sum product",
          "task": "Verify the identity for (a+b)(b+c)(c+a) by listing its mixed terms and the two copies of abc.",
          "card": "symmetric-polynomial-strategies"
        },
        "carelessness": {
          "label": "Matching a term with its denominator",
          "task": "In px+qy+rz collect every copy of (r+p)/(r−1). Reduce its coefficient before canceling its denominator."
        },
        "timing": {
          "label": "Avoiding a full expansion in three roots",
          "task": "After subtracting qrx, rpy and pqz, factor the coefficient of x as pS and cycle the other two."
        },
        "connect": {
          "label": "Recovering the final product term",
          "task": "Write (p+q)(q+r)(r+p) in elementary symmetric sums, and keep track of the subtracted pqr."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check the intermediate value px+qy+rz=−4044 before evaluating the requested cubic expression."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2022-bmt-algebra-9": {
    "practiceCard": "angle-addition",
    "insight": "Add the tangent of a sum and the tangent of a difference. The index three places back can then be interpreted as the difference of the preceding two angles.",
    "check": "At the tenth step the product of the two preceding tangents is one. Check the nonzero right side of the printed equation.",
    "diagnostic": {
      "question": "Which step in locating the undefined sequence term needs practice?",
      "choices": {
        "concept": {
          "label": "Recognizing the tangent identity",
          "task": "Add the formulas for tan(u+v) and tan(u−v) over one denominator. Compare both numerator and denominator with the recurrence.",
          "card": "angle-addition"
        },
        "starting": {
          "label": "Encoding the starting angles",
          "task": "Write √3, −1 and 2−√3 as tangents of integer multiples of π/12."
        },
        "recognition": {
          "label": "Getting the index relation",
          "task": "Use the rule that each new angle is the sum of the preceding two. Express their difference as an earlier angle.",
          "card": "linear-recurrence"
        },
        "carelessness": {
          "label": "Detecting a pole with a negative index",
          "task": "Reduce each angle index modulo 12, remembering that −18 and 6 are congruent."
        },
        "timing": {
          "label": "Avoiding radical iteration",
          "task": "Generate integer angle indices through the first one congruent to 6 instead of repeatedly evaluating the original rational expression."
        },
        "connect": {
          "label": "Checking that undefined really follows",
          "task": "Substitute the preceding tangent product into the original recurrence and verify that its two sides cannot agree."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that every update through x₉ has a nonzero denominator and identify the precise obstruction at x₁₀."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2021-smt-algebra-3": {
    "practiceCard": "difference-of-squares",
    "insight": "Use the output as a nonnegative integer variable. Completing the square on the input leaves a fixed product of two integers.",
    "check": "For each factor pair the requested output is the half-difference. The half-sum provides the shifted input needed to verify attainability.",
    "diagnostic": {
      "question": "Which step in finding the two integer function values needs practice?",
      "choices": {
        "concept": {
          "label": "Completing the square",
          "task": "Compute 51²−2018 and rewrite the radicand as a square minus that number.",
          "card": "completing-the-square"
        },
        "starting": {
          "label": "Factoring the two squares",
          "task": "Set t=|x−51| and factor t²−y², where y is the integer output.",
          "card": "difference-of-squares"
        },
        "recognition": {
          "label": "Listing the possible factor pairs",
          "task": "Factor 583 and list all its positive ordered-by-size divisor pairs."
        },
        "carelessness": {
          "label": "Confusing inputs and outputs",
          "task": "Subtract the smaller factor from the larger and divide by two to recover y, then use their sum to recover t."
        },
        "timing": {
          "label": "Avoiding duplicate signs",
          "task": "Use the nonnegative t and y variables to explain why negative factor pairs add no outputs."
        },
        "connect": {
          "label": "Checking integrality and order",
          "task": "Check that the factors in each pair have the same parity, and sort the resulting two y-values."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Give one integer input for each claimed output and explain why no other positive factor pair remains."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2021-smt-algebra-2": {
    "practiceCard": "squeeze-between-squares",
    "insight": "Choose the square matching the three leading terms. A residual linear term can only move the polynomial to another square while the quadratic square gaps are small.",
    "check": "At x=5 the correction vanishes; x=−3 and 0 must be checked separately. Sum the input values, not the square roots.",
    "diagnostic": {
      "question": "Which step in finding the square-producing integers needs practice?",
      "choices": {
        "concept": {
          "label": "Choosing the nearby square",
          "task": "Expand (x²+3x+c)² and match the coefficient of x² before inspecting the remaining linear term.",
          "card": "completing-the-square"
        },
        "starting": {
          "label": "Bounding on the positive tail",
          "task": "Compare the absolute correction with the smaller gap from Q² to a neighboring square.",
          "card": "squeeze-between-squares"
        },
        "recognition": {
          "label": "Handling the negative tail",
          "task": "For x≤−6 verify that Q is positive and that the positive correction is smaller than 2Q+1."
        },
        "carelessness": {
          "label": "Losing the zero correction",
          "task": "Solve 15−3x=0 separately and substitute the result into the polynomial."
        },
        "timing": {
          "label": "Reducing the finite check",
          "task": "After the two tail bounds, list only the seven integers from −5 through 1 and test their polynomial values."
        },
        "connect": {
          "label": "Computing the requested sum",
          "task": "Collect the inputs giving 25, 16 and 1681 and add those inputs."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check your proposed set against x=−3, 0 and 5, and justify the exclusion of every integer outside your test interval."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-pumac-division-a-algebra-5": {
    "practiceCard": "square-of-sum",
    "insight": "All sign dependence is in one square. Once the diagonal powers have been removed, find the smallest attainable absolute signed sum.",
    "check": "The sign choice +512−256−⋯−1 gives 1. Check that each cross term in the square occurs twice.",
    "diagnostic": {
      "question": "Which step in minimizing the signed double sum needs practice?",
      "choices": {
        "concept": {
          "label": "Recognizing the square",
          "task": "Expand the square of the signed sum through three terms and identify the diagonal and unordered cross terms.",
          "card": "square-of-sum"
        },
        "starting": {
          "label": "Handling the diagonal terms",
          "task": "Use εᵢ²=1 to express the diagonal as a sum of powers of four."
        },
        "recognition": {
          "label": "Proving the parity bound",
          "task": "Separate the i=0 term and show why the signed sum cannot equal zero."
        },
        "carelessness": {
          "label": "Showing the bound is attainable",
          "task": "Compare the largest power of two with the sum of every previous power, then assign signs."
        },
        "timing": {
          "label": "Evaluating the constant sum",
          "task": "Use the first ten powers of four, starting at 4⁰, and compute their geometric sum.",
          "card": "geometric-series"
        },
        "connect": {
          "label": "Recovering the absolute minimum value",
          "task": "Subtract the diagonal from the minimum square, divide by two, then apply the absolute value requested."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Verify that your sign choices give an odd sum and that no candidate can have a smaller square than one."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-pumac-division-a-algebra-3": {
    "practiceCard": "cycle-hunting",
    "insight": "Compute until two consecutive symbolic terms repeat the initial pair. At index 2018 the condition then becomes a shifted product in the original two integers.",
    "check": "Choose the first factor a−1000. Its complementary divisor fixes b−1000, so the two orders are already counted.",
    "diagnostic": {
      "question": "Which step in counting the possible starting pairs needs practice?",
      "choices": {
        "concept": {
          "label": "Proving periodicity",
          "task": "Compute x₂ through x₆ from symbolic a,b. State why the pair x₅,x₆ determines the same future as x₀,x₁.",
          "card": "cycle-hunting"
        },
        "starting": {
          "label": "Finding the requested index",
          "task": "Reduce 2018 modulo five using x₀ as the index-zero term."
        },
        "recognition": {
          "label": "Factoring the product condition",
          "task": "Move the linear terms in ab=1000(a+b+1) to the left and add the constant needed to complete (a−1000)(b−1000).",
          "card": "sfft"
        },
        "carelessness": {
          "label": "Including invalid negative factors",
          "task": "Use ab=1000(a+b+1) with a,b>0 to show each variable itself must exceed 1000."
        },
        "timing": {
          "label": "Counting ordered pairs once",
          "task": "Choose the first positive factor and explain how the other entry is recovered without another factor of two."
        },
        "connect": {
          "label": "Counting the divisors",
          "task": "Factor 1001000 as 1000 times 1001. Multiply the number of choices of each prime exponent.",
          "card": "number-of-divisors"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that the starting pair repeats after five steps even when a particular numerical pair has a shorter period."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2023-bmt-algebra-10": {
    "practiceCard": "useful-factorizations",
    "insight": "Set T to zero to find three candidate linear factors. Restoring the T coefficients turns a cubic equation into one small product and a linear system.",
    "check": "At B=46, M=−9 and T=18 the three factors are 17, 1 and 119. Verify both their product and the strict order.",
    "diagnostic": {
      "question": "Which step in decoding the cubic equation needs practice?",
      "choices": {
        "concept": {
          "label": "Finding the factors with T absent",
          "task": "Set T=0 and factor the homogeneous cubic in B and M. Retain these three linear parts.",
          "card": "useful-factorizations"
        },
        "starting": {
          "label": "Restoring the missing T terms",
          "task": "Add an unknown T coefficient to each trial factor. Compare the cubic and mixed terms and expand your candidate to verify it."
        },
        "recognition": {
          "label": "Using the factorization of 2023",
          "task": "List its positive divisors and select triples whose product is 7·17². Include signs if checking uniqueness independently.",
          "card": "factor-pair-counting"
        },
        "carelessness": {
          "label": "Mixing up the coordinate order",
          "task": "Write separate columns for B,M,T and for X,Y,Z. Check B>T>M using the original variables."
        },
        "timing": {
          "label": "Exploiting the stated uniqueness",
          "task": "Test a divisor triple by solving its three linear equations; once a valid witness is found, use the uniqueness given in the question."
        },
        "connect": {
          "label": "Eliminating for M",
          "task": "Form X+3Y−Z and cancel the B and T terms. Substitute the resulting M into Y and Z.",
          "card": "linear-elimination"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Verify your triple by recomputing all three factor values rather than evaluating the expanded cubic only numerically."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2023-bmt-algebra-9": {
    "practiceCard": "recursive-counting",
    "insight": "Count the values one step earlier, rather than expanding the iterated polynomial. The maximum of the parabola is the only target with a repeated predecessor.",
    "check": "The first three backward counts are 2, 3 and 5. From index 1 to index 2023 there are 2022 transitions.",
    "diagnostic": {
      "question": "Which step in counting the possible starting values needs practice?",
      "choices": {
        "concept": {
          "label": "Counting preimages of the parabola",
          "task": "Complete the square in 4x−4x². Solve for both real predecessors of a target y in [0,1].",
          "card": "recursive-counting"
        },
        "starting": {
          "label": "Starting from the terminal condition",
          "task": "Solve F(x)=0 directly and write the entire first backward set."
        },
        "recognition": {
          "label": "Finding the exceptional target",
          "task": "Identify the y-value where the two square-root branches coincide. Show that this target occurs at every later backward level."
        },
        "carelessness": {
          "label": "Counting one iteration too many",
          "task": "Write the map from x₁ to x₂ and count how many repetitions reach x₂₀₂₃."
        },
        "timing": {
          "label": "Avoiding an iterated polynomial expansion",
          "task": "Track only the number of target values and the exceptional one-preimage case."
        },
        "connect": {
          "label": "Solving the count recurrence",
          "task": "Subtract one from both sides of Cₖ₊₁=2Cₖ−1 to get a geometric sequence.",
          "card": "linear-recurrence"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check your formula on one, two and three applications and explain why no input outside [0,1] can reach zero."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-smt-geometry-7": {
    "practiceCard": "axis-stretch-area",
    "insight": "Use the original angle to find the chord height first. Horizontal compression preserves that height but changes the central angle.",
    "check": "The area in the unit disk uses a 60° sector. Multiply the whole sector-minus-triangle result by three to get the ellipse area.",
    "diagnostic": {
      "question": "Which step in finding the elliptical cap area needs practice?",
      "choices": {
        "concept": {
          "label": "Locating the original chord",
          "task": "Use the vertical symmetry axis to split the given 120° angle into two right-triangle calculations."
        },
        "starting": {
          "label": "Substituting into the ellipse",
          "task": "Express x in terms of y from the half-angle triangle and solve the ellipse equation for the positive height."
        },
        "recognition": {
          "label": "Compressing to a circle",
          "task": "Replace x by x/3 while keeping y fixed. Find the images of both endpoints.",
          "card": "axis-stretch-area"
        },
        "carelessness": {
          "label": "Preserving the wrong central angle",
          "task": "Draw a unit vector to (1/2,√3/2). Compute its angle to the vertical and double it for the circular chord."
        },
        "timing": {
          "label": "Computing the circular segment",
          "task": "Subtract the isosceles triangle area from the sector with angle π/3.",
          "card": "circular-segment"
        },
        "connect": {
          "label": "Scaling the result back",
          "task": "Identify the horizontal and vertical stretch factors and multiply the cap area by their product."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Verify that your chord lies at y=√3/2 and that the ellipse cap is three times its unit-circle counterpart."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-smt-geometry-6": {
    "practiceCard": "isosceles-triangle",
    "insight": "Both A and G are equidistant from C and D. This makes AG the angle bisector in isosceles triangle ACD.",
    "check": "Check that the two requested angles have different vertices. The first is a base angle of ABF, while the second comes from the angle sum in ABG.",
    "diagnostic": {
      "question": "Which step in comparing the pentagon angles needs practice?",
      "choices": {
        "concept": {
          "label": "Recognizing the two equilateral triangles",
          "task": "Use the unit radii and side length to identify BCF and CDG."
        },
        "starting": {
          "label": "Locating AG by symmetry",
          "task": "List the equal distances from A and from G to C and D. Identify the common perpendicular bisector.",
          "card": "isosceles-triangle"
        },
        "recognition": {
          "label": "Bisecting the correct angle",
          "task": "Compute the inscribed angle CAD from side CD and split it using AG."
        },
        "carelessness": {
          "label": "Subtracting the correct angle at B",
          "task": "First find CBG in isosceles BCG; then subtract it from the full pentagon angle ABC.",
          "card": "angle-chasing"
        },
        "timing": {
          "label": "Avoiding unnecessary pentagon lengths",
          "task": "Mark every 60°, 108° and 36° angle supplied by the equilateral triangles and the pentagon."
        },
        "connect": {
          "label": "Recovering the angle at G",
          "task": "Use the two known angles in ABG to determine the remaining angle before forming the ratio."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check your numerator and denominator angles separately against 66° and 84° before simplifying."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2016-pumac-division-a-algebra-7": {
    "practiceCard": "roots-of-unity",
    "insight": "Every root generates further roots by squaring and by shifting first and then squaring. A finite polynomial root set sharply restricts both moduli.",
    "check": "Verify the candidate family in the original identity. At x=1 its value is a power of three, so it is the 3-adic exponent of 2016 that limits the degree.",
    "diagnostic": {
      "question": "Which step in classifying the polynomial solutions needs practice?",
      "choices": {
        "concept": {
          "label": "Generating both root maps",
          "task": "Substitute x=r and x=r+1 when P(r)=0. List the two resulting roots."
        },
        "starting": {
          "label": "Using finiteness under repeated squaring",
          "task": "Consider how the magnitude changes when it lies strictly between zero and one, or strictly above one. Can that orbit be finite?",
          "card": "extremal-principle"
        },
        "recognition": {
          "label": "Intersecting the two unit circles",
          "task": "Solve |r|=|r+1|=1 by locating the perpendicular bisector of their centers. Identify the resulting roots of unity.",
          "card": "roots-of-unity"
        },
        "carelessness": {
          "label": "Forgetting zero and minus one",
          "task": "Track each exceptional real root through the two maps until it would force an unbounded orbit."
        },
        "timing": {
          "label": "Matching multiplicities",
          "task": "At a primitive cube root compare the vanishing orders in P(x²), P(x) and P(x−1).",
          "card": "factor-remainder-theorem"
        },
        "connect": {
          "label": "Checking the converse and degree",
          "task": "Multiply the shifted quadratic factors explicitly, then maximize j subject to 3ʲ dividing 2016."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Explain why your candidate has leading coefficient one and why adding another independent root cannot give a higher degree."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2016-pumac-division-a-algebra-6": {
    "practiceCard": "defined-operation",
    "insight": "Subtract one from every entry. After this change a merge has a fixed loss of two from multiplication, and the question only needs bounds tight enough to round.",
    "check": "For the descending order the first two relative losses total 2/9800. Restore the final one before interpreting any bound for V.",
    "diagnostic": {
      "question": "Which step in bounding the blackboard maximum needs practice?",
      "choices": {
        "concept": {
          "label": "Transforming the board operation",
          "task": "Set u=a−1 and v=b−1. Compute the transformed output [a,b]−1 explicitly.",
          "card": "defined-operation"
        },
        "starting": {
          "label": "Finding a necessary loss",
          "task": "Locate a pair of original leaves that merge before either one is used elsewhere. Bound its product unless they are 99 and 100."
        },
        "recognition": {
          "label": "Handling the exceptional first pair",
          "task": "If a different subtree with two or more leaves is present, find another original-leaf pair inside it. Otherwise inspect the next leaf merged with 99 and 100.",
          "card": "extremal-principle"
        },
        "carelessness": {
          "label": "Keeping the final shift",
          "task": "Write V as the transformed final entry plus one. Track which side of the relative loss bound includes 1/100!."
        },
        "timing": {
          "label": "Estimating later losses",
          "task": "For the descending order compare successive denominator products after the first three merges. Bound the tail geometrically, including the final factor 1."
        },
        "connect": {
          "label": "Choosing the nearest factorial",
          "task": "Use the relative loss bound to compare V with the midpoint between 99! and 100! before rounding the scaled difference."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that your attainable value and upper bound force the same nearest integer after multiplication by one million."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-bmt-geometry-8": {
    "practiceCard": "power-of-a-point",
    "insight": "Each axis cuts the sphere in a chord. The center projects to that chord’s midpoint; use signed endpoint coordinates relative to P.",
    "check": "The common product is positive. Verify k=9 directly in 31−6k+k²/3=4(10−k) before calculating the volume.",
    "diagnostic": {
      "question": "Which step in the three-chord sphere problem needs practice?",
      "choices": {
        "concept": {
          "label": "Finding the common chord product",
          "task": "Use the power of the interior point to relate the products on the three chords. Distinguish positive lengths from signed power.",
          "card": "power-of-a-point"
        },
        "starting": {
          "label": "Choosing perpendicular axes",
          "task": "Take P as the origin and put A, B and C on the positive coordinate directions. Write the signed coordinates of D, E and F."
        },
        "recognition": {
          "label": "Locating the sphere center",
          "task": "Project the center onto each axis and use the midpoint of the chord on that axis.",
          "card": "distance-3d"
        },
        "carelessness": {
          "label": "Getting the quadratic sign",
          "task": "Move 4(10−k) to the left before multiplying by three. Test each factor against the expanded equation."
        },
        "timing": {
          "label": "Avoiding three unrelated unknowns",
          "task": "Replace all three opposite endpoint lengths by the same k divided by the corresponding given length."
        },
        "connect": {
          "label": "Finding the tetrahedron factor",
          "task": "Use the right triangle on two of the three edges as a base and the third as perpendicular height.",
          "card": "prism-pyramid-volumes"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that your three opposite lengths give the same positive product 9 when combined with the three given lengths."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-bmt-geometry-7": {
    "practiceCard": "thales-theorem",
    "insight": "The rectangle AECG supplies a second diameter. Because F lies on the same circle, the direction EF measures distance perpendicular to GF.",
    "check": "The horizontal component of a unit vector must have magnitude at most one. Use this to discard the extraneous sign in the distance equation.",
    "diagnostic": {
      "question": "Which part of computing CJ in the parallelogram needs practice?",
      "choices": {
        "concept": {
          "label": "Finding the common diameter circle",
          "task": "Mark the right angles subtended by AC at E, F and G, then identify the other diagonal of the rectangle.",
          "card": "thales-theorem"
        },
        "starting": {
          "label": "Choosing coordinates for the rectangle",
          "task": "Use AE as the horizontal axis and express all four rectangle corners with only the unknown height h.",
          "card": "coordinate-bash"
        },
        "recognition": {
          "label": "Using EF as a normal",
          "task": "Write the unit vector v in the direction E to F. Explain why its dot product is constant on line GF.",
          "card": "projection-formula"
        },
        "carelessness": {
          "label": "Handling a signed distance",
          "task": "Set the absolute normal coordinate equal to eight. Check whether both resulting horizontal components can belong to a unit vector."
        },
        "timing": {
          "label": "Finding J without solving for F or h",
          "task": "Use the known normal coordinate of G to get hw. Then express the horizontal change on EF required to reach height h."
        },
        "connect": {
          "label": "Using the correct final distance",
          "task": "C lies vertically above E. Which component of the displacement from E to J is CJ?"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that the horizontal component of the E-to-F unit direction is 2/3 and that your final distance exceeds AE."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2025-smt-algebra-6": {
    "practiceCard": "floor-basics",
    "insight": "Look immediately to either side of an integer input. The odd multiplier jumps, while the integer input itself supplies only the midpoint of the gap.",
    "check": "At k=1 the two missing values are 1 and 3, but 2 is attained. The partial gap at the upper limit has not reached its center.",
    "diagnostic": {
      "question": "Which step in counting missing integer outputs needs practice?",
      "choices": {
        "concept": {
          "label": "Mapping a noninteger input interval",
          "task": "For k<x<k+1 determine the floor, ceiling, multiplier and both endpoint limits of the output.",
          "card": "floor-basics"
        },
        "starting": {
          "label": "Handling integer inputs separately",
          "task": "Set x=k exactly and compare its output with the two one-sided limits at k."
        },
        "recognition": {
          "label": "Recognizing the missing gap",
          "task": "Draw the two open output intervals on either side of k and insert the isolated attained value."
        },
        "carelessness": {
          "label": "Counting the endpoints",
          "task": "Count all integers in [2k²−k,2k²+k] inclusively, then remove its midpoint."
        },
        "timing": {
          "label": "Summing the complete gaps",
          "task": "Find the last complete gap below 2025 and sum 2k through that index.",
          "card": "arithmetic-series"
        },
        "connect": {
          "label": "Counting the final partial gap",
          "task": "Compute the first missing integer for k=32 and check whether its midpoint lies within the requested range."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Test your list for k=1 and k=2, then compare the last complete endpoint with the next gap start."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2025-smt-algebra-5": {
    "practiceCard": "difference-of-squares",
    "insight": "Pair factors with opposite signs on both m and t. The next difference of squares leaves an expression symmetric in the squared variables.",
    "check": "The coefficient of each mixed term s²m², s²t² and m²t² should be −2. Check the final sign by comparing 50 with 64.",
    "diagnostic": {
      "question": "Which step in expressing the four-factor product needs practice?",
      "choices": {
        "concept": {
          "label": "Pairing the four linear factors",
          "task": "Match s+m+t with s−m−t. Identify the analogous remaining pair.",
          "card": "difference-of-squares"
        },
        "starting": {
          "label": "Reducing the second product",
          "task": "Write (m+t)² and (m−t)² in terms of m²+t² and 2mt. Look for a second pair of conjugate expressions."
        },
        "recognition": {
          "label": "Using the known power sums",
          "task": "Expand (s²+m²+t²)² and isolate the sum of the three mixed terms."
        },
        "carelessness": {
          "label": "Tracking the mixed-term signs",
          "task": "Compare the coefficient of m²t² in (s²−m²−t²)² before and after subtracting 4m²t²."
        },
        "timing": {
          "label": "Avoiding a cubic system",
          "task": "Check the degrees in the target product and try expressing it with only the two even power sums."
        },
        "connect": {
          "label": "Substituting the fourth powers",
          "task": "Replace the sum of fourth powers as a whole, then subtract the square of the given sum of squares."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Test your polynomial identity at s=m=t=1 before using the supplied numerical data."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2017-pumac-division-a-combinatorics-8": {
    "practiceCard": "expected-value",
    "insight": "Just before each new bit, start another attempt at the target. When the first full match appears, shorter surviving attempts correspond exactly to suffixes matching prefixes.",
    "check": "For target 0000 all four lengths survive, worth 2+4+8+16=30. For a target with no proper overlap the expected wait is 16.",
    "diagnostic": {
      "question": "Which step in averaging the first appearance time needs practice?",
      "choices": {
        "concept": {
          "label": "Using fair bets to track expectation",
          "task": "Start one player per bit with one unit. For any active player, compare their current wealth with their expected wealth after the next bit.",
          "card": "expected-value"
        },
        "starting": {
          "label": "Identifying the active attempts",
          "task": "At the final four-bit match, list the start times from which a player could still be active."
        },
        "recognition": {
          "label": "Characterizing partial matches",
          "task": "For a player who saw only the last k bits, compare those bits with both the start and end of the target."
        },
        "carelessness": {
          "label": "Assuming overlaps are independent",
          "task": "For k=3 explicitly list the four-bit words whose first three bits equal their last three. Count free bits instead."
        },
        "timing": {
          "label": "Averaging over all sixteen words",
          "task": "For each k multiply its terminal payout by the probability that the random word has this overlap.",
          "card": "total-expectation"
        },
        "connect": {
          "label": "Justifying the stopping argument",
          "task": "Use disjoint four-bit blocks to bound the expected wait and bound the sum of surviving payouts by 30 at each stopped time."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check the conditional waiting time for 0000 and for a word such as 0001 before averaging all targets."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2017-pumac-division-a-combinatorics-7": {
    "practiceCard": "permutation-cycle-structure",
    "insight": "Count r+c once per rook to force equality in two square-sum bounds. The resulting graph has degree two on both sides and decomposes into cycles.",
    "check": "An alternating cycle can exchange its two colors independently. Divide by 2 for each cycle, not just once for the entire board.",
    "diagnostic": {
      "question": "Which part of counting the jumping-rook placements needs practice?",
      "choices": {
        "concept": {
          "label": "Forcing two rooks in each line",
          "task": "Sum each occupied cell’s row and column counts. Apply a square-sum bound separately to the eight row counts and to the eight column counts.",
          "card": "cauchy-schwarz"
        },
        "starting": {
          "label": "Representing a board as a graph",
          "task": "Make row and column vertices and one edge per occupied square. Translate the line occupancies into degrees."
        },
        "recognition": {
          "label": "Obtaining the relative permutation",
          "task": "Choose a first perfect matching to identify rows with columns. Explain why cycles of the second matching cannot have length one.",
          "card": "permutation-cycle-structure"
        },
        "carelessness": {
          "label": "Correcting the cycle-color overcount",
          "task": "On a board with two disjoint alternating cycles, count the possible assignments of the first color. Generalize to h cycles.",
          "card": "uniform-overcount"
        },
        "timing": {
          "label": "Listing all cycle shapes",
          "task": "Partition 8 into parts of size at least two and check that each partition has been counted exactly once."
        },
        "connect": {
          "label": "Treating repeated cycles correctly",
          "task": "For the type 4+4 identify the factors for two rotations and the interchange of equal-length cycles."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check your total for the single 8-cycle type against (8!)²/16 before summing the other types."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-bmt-algebra-6": {
    "practiceCard": "am-gm",
    "insight": "At a fixed total S, the squares bound the magnitude of xyz. An upper bound for the right side of the constraint becomes a lower bound for S.",
    "check": "Substitute x=y=z=2/3 back into 7S+9xyz. Checking the constraint is what turns the lower bound into an attained minimum.",
    "diagnostic": {
      "question": "Which step in minimizing the sum of squares needs practice?",
      "choices": {
        "concept": {
          "label": "Bounding a product of real variables",
          "task": "Apply AM–GM to x²,y²,z² and take a square root before comparing xyz with its absolute value.",
          "card": "am-gm"
        },
        "starting": {
          "label": "Choosing a single variable",
          "task": "Call the requested sum S and express the product bound using only S."
        },
        "recognition": {
          "label": "Reading the inequality direction",
          "task": "Replace xyz by its largest possible value for fixed S. Decide which values of S cannot produce 12."
        },
        "carelessness": {
          "label": "Treating negative products as positive",
          "task": "Compare xyz, |xyz| and the upper bound on |xyz| when one variable is negative."
        },
        "timing": {
          "label": "Finding the crossing without solving a cubic",
          "task": "Test the equal-positive case and then use monotonicity of 7S+9(S/3)³ᐟ²."
        },
        "connect": {
          "label": "Verifying attainment",
          "task": "Compute the sum of squares and the product for the proposed triple, then check the defining equation."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Show both that a smaller S is impossible and that S=4/3 occurs for actual real variables."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-bmt-algebra-5": {
    "practiceCard": "products-over-roots",
    "insight": "Express d using a root r, then factor r²+3 into two linear factors. Products of linear factors over all cubic roots can be read from P itself.",
    "check": "If two cubic roots produced one d, the third would have to be −4/3. Substituting it tests this potential overcount.",
    "diagnostic": {
      "question": "Which step in taking the product over distinct d needs practice?",
      "choices": {
        "concept": {
          "label": "Turning a product into two evaluations",
          "task": "Factor r²+3 over the complex numbers and write each product of linear factors in terms of P.",
          "card": "products-over-roots"
        },
        "starting": {
          "label": "Expressing d from a common root",
          "task": "Solve r²+dr+3=0 for d and check that r cannot be zero.",
          "card": "root-transformations"
        },
        "recognition": {
          "label": "Checking whether different roots give the same d",
          "task": "If r and t satisfy the same monic quadratic, find rt from its constant term. Use the product of all cubic roots.",
          "card": "vietas-general"
        },
        "carelessness": {
          "label": "Losing a sign in the denominator",
          "task": "Write the product of the three minus signs and the product of the cubic roots separately."
        },
        "timing": {
          "label": "Solving the cubic unnecessarily",
          "task": "At x=±i√3 reduce x² before evaluating P(x). Compare the two results."
        },
        "connect": {
          "label": "Checking multiplicities",
          "task": "Look at the real derivative and then explain how complex conjugation constrains repeated nonreal roots in a real cubic."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that your numerator product is four, and justify that exactly three distinct parameter values are being multiplied."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2020-smt-geometry-5": {
    "practiceCard": "eulers-polyhedron-formula",
    "insight": "Use Euler to narrow odd counts. At 15 edges pass to the dual; at 17 edges use the bipartition forced by even faces.",
    "check": "Adding a line across a flat facet does not create a polyhedron edge. A creased convex roof realizes the diagonal as the intersection of two distinct face planes.",
    "diagnostic": {
      "question": "Which step in proving the minimum odd edge count needs practice?",
      "choices": {
        "concept": {
          "label": "Combining face and vertex bounds",
          "task": "Use the face-size and vertex-degree handshakes, then eliminate F with Euler’s formula.",
          "card": "eulers-polyhedron-formula"
        },
        "starting": {
          "label": "Handling the 13-edge case",
          "task": "Compute the integer upper bound on F and both resulting bounds on V. Check for a contradiction."
        },
        "recognition": {
          "label": "Ruling out 15 edges",
          "task": "Pass to the triangulated dual, remove the vertex corresponding to the hexagon, and inspect an ear of the remaining triangulated polygon."
        },
        "carelessness": {
          "label": "Checking the 17-edge degree pattern",
          "task": "Compute the total degree excess above three on eleven vertices. Locate that excess in the two parts of a bipartite graph.",
          "card": "handshake-lemma"
        },
        "timing": {
          "label": "Showing every cycle is even",
          "task": "Sum the even lengths of faces on one side of a simple cycle. Count how often each interior edge is included."
        },
        "connect": {
          "label": "Constructing a genuine 19th edge",
          "task": "Crease the top face of a hexagonal prism along an opposite-vertex diagonal. Check both new face sizes and convexity.",
          "card": "bound-and-construct"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Verify that your lower bound covers each of 13, 15 and 17, and that your example still has only even faces."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2020-smt-geometry-4": {
    "practiceCard": "right-triangle-inradius",
    "insight": "In each small right triangle, the incenter is one inradius from each coordinate axis. The relative sides of AC occupied by B and D determine whether to add or subtract the two inradii.",
    "check": "The convex configuration gives a height of five. For the permitted concave placement, the same bases have a vertical separation of one.",
    "diagnostic": {
      "question": "Which step in finding the incenter trapezoid area needs practice?",
      "choices": {
        "concept": {
          "label": "Locating the four right angles",
          "task": "Use the two equal distances from B to A and C, then do the same for D. Locate both vertices relative to the perpendicular bisector."
        },
        "starting": {
          "label": "Computing the inradii",
          "task": "Use AE=12 and compute BE and DE. Apply the right-triangle inradius formula to each pair of legs.",
          "card": "right-triangle-inradius"
        },
        "recognition": {
          "label": "Building the parallel bases",
          "task": "Mark the points at horizontal distance r on either side of the vertical axis. Compute each base length."
        },
        "carelessness": {
          "label": "Choosing the trapezoid height",
          "task": "Draw B and D on opposite sides of AC, then on the same side. Find the separation of the two lines of incenters in each drawing.",
          "card": "casework-method"
        },
        "timing": {
          "label": "Computing the sides of the incenter trapezoid",
          "task": "Use the two horizontal bases and perpendicular height directly, without finding its sloping sides."
        },
        "connect": {
          "label": "Checking that the concave configuration is legal",
          "task": "Take A=(−12,0), B=(0,5), C=(12,0), D=(0,9). Check the given four lengths and trace the simple quadrilateral."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Verify both possible results using the common average base length of five."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2025-pumac-division-a-algebra-5": {
    "practiceCard": "double-angle",
    "insight": "The fixed-point angle has two possible congruences. Count the angles on either side of π/2 before choosing the two central cosines.",
    "check": "Both central grid points use index q=m/4 but different denominators. Their average is small because the two roots have opposite signs.",
    "diagnostic": {
      "question": "Which step in estimating the median fixed point needs practice?",
      "choices": {
        "concept": {
          "label": "Converting iteration to angle multiplication",
          "task": "Write x=cos θ and evaluate one and two iterations before generalizing.",
          "card": "double-angle"
        },
        "starting": {
          "label": "Finding all fixed-point branches",
          "task": "Solve cos(mθ)=cos θ using both congruences modulo 2π. Verify the total distinct-root count against the polynomial degree.",
          "card": "chebyshev-polynomials"
        },
        "recognition": {
          "label": "Identifying the central pair",
          "task": "For m=4q count the allowed indices below π/2 in each grid, remembering that zero is shared."
        },
        "carelessness": {
          "label": "Averaging roots instead of angles",
          "task": "Convert the two angles adjacent to π/2 into sines with opposite signs before taking their arithmetic mean."
        },
        "timing": {
          "label": "Bounding the tiny difference",
          "task": "Apply the mean-value theorem to sin on the short interval between the two offsets; bound the cosine there."
        },
        "connect": {
          "label": "Proving first occurrence",
          "task": "Use the lower bound to exclude every earlier N≥2, the upper bound for N=1013 and a direct check for N=1."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check the central pair for m=4 and explain why the median scale is 1/m² instead of 1/m."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2025-pumac-division-a-algebra-4": {
    "practiceCard": "binomial-theorem",
    "insight": "Mirror the positive and negative indices around the central binomial term. The size and sign of what remains determine the floor.",
    "check": "The residual power is positive and less than one. After dividing by two, S is just above an integer; check which integer it is.",
    "diagnostic": {
      "question": "Which part of finding the binary valuation needs practice?",
      "choices": {
        "concept": {
          "label": "Creating the cosine sum",
          "task": "Write the binomial expansion with opposite complex exponential bases. Pair the exponent +3ij with −3ij.",
          "card": "eulers-formula"
        },
        "starting": {
          "label": "Finding the unpaired term",
          "task": "Identify the exponent-zero term at the center and explain why every other cosine gets a coefficient of two.",
          "card": "binomial-theorem"
        },
        "recognition": {
          "label": "Bounding the exponential remainder",
          "task": "Locate 3/2 between π/3 and π/2 to compare 2cos(3/2) with zero and one."
        },
        "carelessness": {
          "label": "Taking a floor of a negative number",
          "task": "Write S as an integer plus a small positive quantity before applying the floor."
        },
        "timing": {
          "label": "Evaluating the central coefficient valuation",
          "task": "Add 2025 to itself in binary or apply the factorial valuation formula; count the carries.",
          "card": "kummers-theorem"
        },
        "connect": {
          "label": "Accounting for the halving",
          "task": "Determine the power of two in C first, then translate that result to −C/2."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check your binary expansion by summing its powers of two and confirm that there are eight ones."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2025-bmt-algebra-8": {
    "practiceCard": "change-of-base",
    "insight": "Clear the two change-of-base denominators before factoring. Identifying a valid base leaves the question of all smaller bases.",
    "check": "Base 11 comes closest to an integer argument: its value lies strictly between 51 and 52. Rounding it to 52 would change the answer.",
    "diagnostic": {
      "question": "Which part of finding the smallest logarithmic base needs practice?",
      "choices": {
        "concept": {
          "label": "Choosing common logarithms",
          "task": "Express each of 30, 24, 15 and 6 in prime factors. Introduce one logarithm for each prime.",
          "card": "change-of-base"
        },
        "starting": {
          "label": "Clearing the nested denominators",
          "task": "Multiply both large expressions by (x+y)(y+z), then factor the resulting quadratics."
        },
        "recognition": {
          "label": "Reading the surviving ratio",
          "task": "Convert 2x+y and 2x+y+z back to logarithms of single integers.",
          "card": "log-rules"
        },
        "carelessness": {
          "label": "Checking the minimum requirement",
          "task": "For each integer m below 12, the only possible argument is m raised to h. State what must be ruled out."
        },
        "timing": {
          "label": "Controlling near-integer rounding",
          "task": "Use rational lower and upper bounds on h and raise to integer powers before comparing with neighboring integers."
        },
        "connect": {
          "label": "Checking the closest comparison",
          "task": "For m=11 use t=51 and test the two integer inequalities bounding 11ʰ without rounding a decimal."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Verify that base 12 gives exactly 60 and explain how your proof excludes each admissible smaller base."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2025-bmt-algebra-6": {
    "practiceCard": "vietas-quadratic",
    "insight": "Fix one sine zero first. The two roots of its quadratic have a simple sum even though their individual values contain radicals.",
    "check": "At x=0 the quadratic is negative, and at ±1/2 it is positive for every k≥1. The logarithmic expression itself is undefined at zero.",
    "diagnostic": {
      "question": "Which step in summing the infinitely many roots needs practice?",
      "choices": {
        "concept": {
          "label": "Indexing the sine zeros",
          "task": "Write the log value as kπ with k an integer, retaining the radian period."
        },
        "starting": {
          "label": "Using the bound on x",
          "task": "Find a lower bound on (1+x)/x² across both halves of the domain. Use it to exclude nonpositive k."
        },
        "recognition": {
          "label": "Pairing the two roots",
          "task": "Rearrange for a fixed T into a quadratic and use its coefficient ratio to find the sum of its roots.",
          "card": "vietas-quadratic"
        },
        "carelessness": {
          "label": "Including an out-of-range root",
          "task": "Test the quadratic at zero and both endpoints ±1/2 to locate its two roots."
        },
        "timing": {
          "label": "Avoiding individual quadratic radicals",
          "task": "Write down the first pair sum and the ratio between successive pair sums.",
          "card": "geometric-series"
        },
        "connect": {
          "label": "Justifying the infinite sum",
          "task": "Use the quadratic formula to bound the magnitude of each root by a constant times the inverse square root of T."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check whether your method counts two roots per positive k and starts the geometric sum at k=1."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2025-smt-general-10": {
    "practiceCard": "complementary-counting",
    "insight": "Treat a domino as an edge between neighboring cells. Two edges conflict exactly when they meet at one cell.",
    "check": "The same domino footprints can have two distinct checker assignments. Check that rotating a double-six domino end for end leaves its markings unchanged.",
    "diagnostic": {
      "question": "Which part of counting the finished board needs practice?",
      "choices": {
        "concept": {
          "label": "Modeling a domino placement",
          "task": "Draw the six cell centers and join side-neighbors. Count the horizontal and vertical edges separately."
        },
        "starting": {
          "label": "Selecting the pair of dominoes",
          "task": "Count unordered pairs of different edges before imposing nonoverlap. Explain why swapping the identical dominoes creates no new board."
        },
        "recognition": {
          "label": "Subtracting overlapping pairs",
          "task": "At a cell with d neighbors choose two incident edges. Compare the corner cells with the two middle cells.",
          "card": "complementary-counting"
        },
        "carelessness": {
          "label": "Identifying boards under rotation",
          "task": "Keep the grid positions fixed and compare two patterns related by a board rotation under the stated rules."
        },
        "timing": {
          "label": "Checking all orientations efficiently",
          "task": "Alternatively split by zero, one or two vertical dominoes. Count domino footprints before assigning checker colors.",
          "card": "casework-method"
        },
        "connect": {
          "label": "Accounting for the two checkers",
          "task": "After covering four cells, choose which of the two remaining cells gets the black checker."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that your footprint count is eleven before coloring the two uncovered cells."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2025-smt-general-9": {
    "practiceCard": "digit-count",
    "insight": "Count one final equation. Each new index appears twice and each added term brings two variable names and one plus sign.",
    "check": "From 1000 through 2025 there are 1026 four-digit indices. The terminal z=0 adds three characters only once.",
    "diagnostic": {
      "question": "Which part of counting the final equation needs practice?",
      "choices": {
        "concept": {
          "label": "Counting both subscripts",
          "task": "Write the term with index 12 and count the digits in its x and y subscripts separately.",
          "card": "digit-count"
        },
        "starting": {
          "label": "Finding the fixed characters",
          "task": "Remove the subscripts mentally and count the variables and plus sign contributed by one added term."
        },
        "recognition": {
          "label": "Grouping indices by length",
          "task": "Split the index set at 10, 100 and 1000. Record the number of indices and digits per index in each group."
        },
        "carelessness": {
          "label": "Handling the final endpoint",
          "task": "Count integers from 1000 through 2025 inclusively and check the total number of indices across all groups.",
          "card": "fencepost-counting"
        },
        "timing": {
          "label": "Adding every intermediate equation",
          "task": "Write the final board for two students and identify exactly which characters remain on it."
        },
        "connect": {
          "label": "Counting the original equation",
          "task": "Count z, the equals sign and zero once. Determine which plus sign separates z from the first product."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check your count of subscript digits against 13,986 before restoring the other characters."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2023-pumac-division-a-geometry-7": {
    "practiceCard": "chord-length",
    "insight": "Each auxiliary circle has diameter joining I to a vertex. Parametrize a line between two contact points and use its known first root to find the other intersection.",
    "check": "The two second-intersection scales out of A₀ have opposite signs in this triangle. Use the absolute value of their product when computing an area.",
    "diagnostic": {
      "question": "Which part of summing the three constructed areas needs practice?",
      "choices": {
        "concept": {
          "label": "Identifying the diameter circle",
          "task": "Use the two perpendicular radii at the tangent points adjacent to B to show that I, B and those points are concyclic."
        },
        "starting": {
          "label": "Finding the nonzero intersection parameter",
          "task": "Substitute P+t(Q−P) into X·X=B·X. Remove the known solution t=0 and use the equal lengths of P and Q.",
          "card": "vector-dot-product"
        },
        "recognition": {
          "label": "Computing the contact chord",
          "task": "Find the central angle between radii to contacts on BC and CA. Use it to express their chord through r and C/2.",
          "card": "chord-length"
        },
        "carelessness": {
          "label": "Keeping the area positive",
          "task": "Find the two signed scales along the sides from A₀. Decide when taking their product requires an absolute value."
        },
        "timing": {
          "label": "Reducing the cyclic expression",
          "task": "Replace s−a, s−b and s−c by three tangent lengths and expand the sum of (y−z)²/(yz).",
          "card": "incircle-tangent-lengths"
        },
        "connect": {
          "label": "Finding the contact-triangle area",
          "task": "Split the contact triangle at I and sum the three areas using the two radii and the sine of their included angle.",
          "card": "trig-area"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Divide your total area by the contact-triangle area and compare the result with √3−1."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2023-pumac-division-a-geometry-6": {
    "practiceCard": "spiral-similarity",
    "insight": "Compare the two circumcenters by projecting their difference onto BB′ and CC′. Half of each displacement is the required projection.",
    "check": "The original circumradius is 25. Check that the direct multiplier has |q−1|=(1+√3)/2, and that reflection is not implicitly being treated as the same multiplier.",
    "diagnostic": {
      "question": "Which part of finding the distance between circumcenters needs practice?",
      "choices": {
        "concept": {
          "label": "Connecting the two circumcenters",
          "task": "On the line through D,B,B′ mark the midpoints of DB and DB′. Compute the difference of the two circumcenters’ projections.",
          "card": "vector-dot-product"
        },
        "starting": {
          "label": "Scaling the displacement triangle",
          "task": "For a direct similarity z↦qz, express the displacement of each vertex as a single multiplier times its original vector.",
          "card": "spiral-similarity"
        },
        "recognition": {
          "label": "Computing the original circumradius",
          "task": "Apply Heron to sides 14, 30 and 40, then divide their product by four times that area.",
          "card": "circumradius-area"
        },
        "carelessness": {
          "label": "Finding the multiplier’s magnitude",
          "task": "Use the cosine of 75° in the squared distance between the complex numbers 1 and q.",
          "card": "law-of-cosines"
        },
        "timing": {
          "label": "Tracking more points than necessary",
          "task": "Use the two projection equations to eliminate D before introducing the coordinates of the circumcenters."
        },
        "connect": {
          "label": "Handling the orientation assumption",
          "task": "Reflect C before applying the rotation and dilation. Check whether the squared distance you obtain could be the square of the required positive quadratic surd."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Use B=14 and C=32+24i to test your formula in the direct orientation; check what assumption you need if C′ is on the other side of AB′."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2021-bmt-geometry-4": {
    "practiceCard": "regular-polygon-area",
    "insight": "Follow a pair of edges at a time. The chord joining two reflex vertices rotates by the same angle after every pair.",
    "check": "The star has 16 edges, but the central octagon has eight sides. Each outward spike has two unit sides enclosing 15°.",
    "diagnostic": {
      "question": "Which step in finding the alternating-angle polygon area needs practice?",
      "choices": {
        "concept": {
          "label": "Computing the signed turn",
          "task": "Subtract each interior angle from 180°. Keep the negative sign for the turn at a reflex vertex.",
          "card": "polygon-angle-sums"
        },
        "starting": {
          "label": "Finding the central polygon",
          "task": "Join consecutive reflex vertices and track one such chord after a pair of unit sides. Determine its rotation."
        },
        "recognition": {
          "label": "Computing the octagon side",
          "task": "Bisect the narrow isosceles spike and express half its base in terms of the half-apex angle."
        },
        "carelessness": {
          "label": "Counting the spikes",
          "task": "Trace a complete turn in two-edge steps. Mark one triangular spike per step before adding areas."
        },
        "timing": {
          "label": "Avoiding an unnecessary half-angle radical",
          "task": "The octagon area uses b². Replace 4sin²7.5° by 2(1−cos15°) directly.",
          "card": "regular-polygon-area"
        },
        "connect": {
          "label": "Computing a spike area",
          "task": "Use half the product of the two unit sides times the sine of their included angle.",
          "card": "trig-area"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that the disjoint pieces add to the central octagon plus eight copies of a triangle of area sin(15°)/2."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2021-bmt-geometry-2": {
    "practiceCard": "tangent-circle-packing",
    "insight": "Separate the triangle of centers from its outer tangent lines. A lower bound must allow different arrangements and scalene enclosing triangles.",
    "check": "At side 4, the inner triangle gives 1+2+3=6 in Oler’s bound. The candidate must attain this count as well as the claimed area.",
    "diagnostic": {
      "question": "Which part of the six-circle minimum needs practice?",
      "choices": {
        "concept": {
          "label": "Distinguishing a packing from a minimum",
          "task": "Draw the three-row packing and identify which direction of the area bound it proves. State the other direction still required.",
          "card": "bound-and-construct"
        },
        "starting": {
          "label": "Locating the three centers on the bottom row",
          "task": "Place adjacent centers at distance 2. Determine the side length of the equilateral hull of all six centers.",
          "card": "tangent-circle-packing"
        },
        "recognition": {
          "label": "Accounting for the unit margins",
          "task": "At an outer vertex draw its angle bisector. Use the 30° half-angle and unit perpendicular distance to find the extra length at one end.",
          "card": "special-right-triangles"
        },
        "carelessness": {
          "label": "Applying the inequality to the outer triangle",
          "task": "Move each side inward by the disk radius before finding the area and perimeter in the packing bound."
        },
        "timing": {
          "label": "Comparing different triangle shapes",
          "task": "Fix the outer area and differentiate the center-count bound with respect to the outer perimeter. Check the sign of both terms."
        },
        "connect": {
          "label": "Turning the count into a strict area bound",
          "task": "Evaluate the bound in the equilateral candidate and explain what happens to its inner side, area and perimeter at any smaller feasible scale."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Test whether your argument excludes every scalene container and whether it allows equality at the pictured equilateral packing."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2019-smt-discrete-7": {
    "practiceCard": "wilsons-theorem",
    "insight": "The two coprime factors of the triangular number serve different purposes: the factorial quotient is visibly zero modulo 50, and Wilson handles 101.",
    "check": "Test your remainder by checking it is a multiple of 50, is below 5050, and multiplying it by 24 gives −1 modulo 101.",
    "diagnostic": {
      "question": "Which step in reducing the factorial quotient needs practice?",
      "choices": {
        "concept": {
          "label": "Recognizing Wilson’s prime",
          "task": "Identify the prime whose immediately preceding factorial is 100!. Write its residue modulo that prime.",
          "card": "wilsons-theorem"
        },
        "starting": {
          "label": "Factoring the triangular modulus",
          "task": "Evaluate 1+⋯+100 and keep its coprime factors 50 and 101 visible."
        },
        "recognition": {
          "label": "Using the factor 50",
          "task": "Write the quotient as the product of all integers from 5 through 100 and locate a multiple of 50."
        },
        "carelessness": {
          "label": "Dividing modulo the wrong modulus",
          "task": "Explain why 24 can be canceled modulo 101. Keep the separate zero condition modulo 50 intact."
        },
        "timing": {
          "label": "Combining the residues efficiently",
          "task": "Set the remainder equal to 50t and exploit 2·50≡−1 modulo 101 to obtain a small coefficient.",
          "card": "crt"
        },
        "connect": {
          "label": "Choosing the least representative",
          "task": "After solving for t modulo 101, pick its representative between 0 and 100 and multiply by 50."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Compare your result modulo 101 with 21 and verify divisibility by 50."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2019-smt-discrete-3": {
    "practiceCard": "gap-method",
    "insight": "Place the other letters first. Distinct gaps keep the I letters separated without giving them labels.",
    "check": "There are seven non-I letters and eight gaps. The two end gaps count even when neither is chosen.",
    "diagnostic": {
      "question": "Which step in rearranging MISSISSIPPI needs practice?",
      "choices": {
        "concept": {
          "label": "Finding a placement that prevents adjacency",
          "task": "Arrange every non-I letter first and mark all safe positions for a single I.",
          "card": "gap-method"
        },
        "starting": {
          "label": "Counting the repeated letters",
          "task": "Write down how many M, S and P remain. Divide the seven-letter factorial by the factorial of each repeated multiplicity.",
          "card": "multiset-permutations"
        },
        "recognition": {
          "label": "Choosing distinct gaps",
          "task": "Explain why a valid arrangement uses at most one I per gap and how to recover the chosen gaps from the finished word."
        },
        "carelessness": {
          "label": "Missing the end gaps",
          "task": "Draw a line of seven letters and mark both outside positions as well as the six internal spaces."
        },
        "timing": {
          "label": "Labeling the I letters unnecessarily",
          "task": "Choose an unordered four-subset of the eight positions. Decide why permuting the four identical I letters creates no new word."
        },
        "connect": {
          "label": "Combining the two counts",
          "task": "For one fixed non-I order count the placements; then check whether two different non-I orders could give the same final word."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Test your method on M I I S: compare its count with arranging M,S and choosing two of their three gaps."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2021-pumac-division-a-number-theory-4": {
    "practiceCard": "inclusion-exclusion",
    "insight": "Sum over multiples of a square-free divisor d first. Expanding produces reciprocal, constant and linear terms in d, each with a simple alternating sum.",
    "check": "Check the sign of (1−2)(1−5)(1−101) and verify that 4039=7·577 before adding prime factors with multiplicity.",
    "diagnostic": {
      "question": "Which step in summing cubes over coprime residues needs practice?",
      "choices": {
        "concept": {
          "label": "Setting up inclusion-exclusion",
          "task": "List the three prime divisibility conditions to exclude. Give the signs for products of zero, one, two or three primes.",
          "card": "inclusion-exclusion"
        },
        "starting": {
          "label": "Summing the multiples of d",
          "task": "Write k=dj and sum j³ up to n/d. Expand the square and collect the powers of d.",
          "card": "power-sums"
        },
        "recognition": {
          "label": "Turning alternating sums into products",
          "task": "Expand (1−1/2)(1−1/5)(1−1/101) and compare its terms with the reciprocal-divisor part."
        },
        "carelessness": {
          "label": "Keeping the constant term",
          "task": "Sum the eight signs from all subsets. Apply that sum to the term independent of d."
        },
        "timing": {
          "label": "Handling the final large integer",
          "task": "Factor out n² and 100 before multiplying anything out. Factor the remaining 4039.",
          "card": "exponent-tracking"
        },
        "connect": {
          "label": "Computing the requested statistic",
          "task": "Tabulate each prime and its multiplicity, then sum prime times exponent instead of multiplying those entries."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that your factored answer divided by 2020² equals 100·7·577."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2021-pumac-division-a-number-theory-3": {
    "practiceCard": "gaussian-integers",
    "insight": "View the equation as a Gaussian norm. The four prime factors of the norm appear only once, so a conjugate pair must split between z and its conjugate.",
    "check": "Multiplication by i rotates a solution. Swapping x and y generally gives another positive ordered pair, already accounted for by the conjugate choices.",
    "diagnostic": {
      "question": "Which step in counting the sum-of-squares representations needs practice?",
      "choices": {
        "concept": {
          "label": "Splitting the rational primes",
          "task": "For each of 5, 13, 17 and 29 find two squares that sum to it. Write its Gaussian conjugate factors.",
          "card": "gaussian-integers"
        },
        "starting": {
          "label": "Starting from the norm",
          "task": "Set z=x+iy, form z times its conjugate, and identify the rational integer whose factors are being distributed."
        },
        "recognition": {
          "label": "Choosing one from each conjugate pair",
          "task": "Explain why taking both Gaussian factors of the same rational prime into z would force a square of that rational prime in its norm."
        },
        "carelessness": {
          "label": "Dividing by too many symmetries",
          "task": "The problem asks for ordered pairs. Track unit rotations separately from interchange of the two coordinates."
        },
        "timing": {
          "label": "Testing all possible x",
          "task": "Count the independent conjugate choices for the four split primes before selecting a quadrant."
        },
        "connect": {
          "label": "Excluding axis solutions",
          "task": "If x or y is zero, what must be true of 32045? Compare that with its prime exponents."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that your signed ordered count is 64 and explain how it becomes the first-quadrant count."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-bmt-discrete-math-9": {
    "practiceCard": "geometric-series",
    "insight": "The base has order 41. Make the second copy of the sum use negative squares, so multiplying the two copies produces a difference of squares.",
    "check": "Check 9²≡−1 modulo 41. The two copies of the complete residue system in the original sum become a factor of four after squaring.",
    "diagnostic": {
      "question": "Which step in evaluating the modular square sum needs practice?",
      "choices": {
        "concept": {
          "label": "Finding the exponent modulus",
          "task": "Use 4=2² and Fermat modulo 83. Since 41 is prime, explain why the order is exactly 41.",
          "card": "fermats-little-theorem"
        },
        "starting": {
          "label": "Identifying repeated terms",
          "task": "Reduce all 82 indices modulo 41 and count how often each class occurs before forming the square."
        },
        "recognition": {
          "label": "Changing a positive square to a negative one",
          "task": "Check 9² modulo 41. Explain why replacing every index by nine times itself preserves the sum."
        },
        "carelessness": {
          "label": "Losing the factor of four",
          "task": "Write the original sum as 2G before squaring it. Track this scalar separately from the double sum."
        },
        "timing": {
          "label": "Avoiding an 82-by-82 expansion",
          "task": "Change from x,y to x−y,x+y modulo 41 and write its inverse.",
          "card": "bijection-method"
        },
        "connect": {
          "label": "Evaluating the product rows",
          "task": "Fix u and sum (ζᵘ)ᵛ over all v. Treat u=0 separately from a ratio different from one.",
          "card": "geometric-series"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that the square of a single complete sum is 41 modulo 83 before restoring the repeated indices."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-bmt-discrete-math-8": {
    "practiceCard": "stars-and-bars",
    "insight": "Divisibility leaves some exponent unused. Count that exponent as another slot, then optimize separately for each prime.",
    "check": "The ratio at p=2, e=4 is exactly one. Include both adjacent exponents when forming the maximizing integers.",
    "diagnostic": {
      "question": "Which step in maximizing the ordered-tuple count needs practice?",
      "choices": {
        "concept": {
          "label": "Counting divisibility instead of equality",
          "task": "Introduce the exponent left over after assigning copies of p to the five entries. Count the resulting six-part weak compositions.",
          "card": "stars-and-bars"
        },
        "starting": {
          "label": "Separating different primes",
          "task": "Explain why choices of the 2-exponents place no restrictions on the 3-exponents in any of the five entries.",
          "card": "multiplicative-functions"
        },
        "recognition": {
          "label": "Locating the maximum exponent",
          "task": "Divide the local factor at e+1 by its value at e. Determine where this ratio first becomes at most one."
        },
        "carelessness": {
          "label": "Missing a tied exponent",
          "task": "At p=2 compare the factors at e=4 and e=5 directly, then check the neighboring ratios."
        },
        "timing": {
          "label": "Searching large primes",
          "task": "Evaluate the first growth ratio at e=0. Show the later ratios are smaller, so p≥7 cannot improve the product."
        },
        "connect": {
          "label": "Summing all maximizers",
          "task": "Keep the optimal odd part fixed and form both integers from the two allowed powers of 2."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check why multiplying 720 by 2 preserves the ratio but multiplying 1440 by 2 reduces it."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-algebra-8": {
    "practiceCard": "floor-basics",
    "insight": "An integral sum of the two fractional parts can only be zero or one. Use the input to distinguish these cases, then count integer heights of one parabola.",
    "check": "At height 56 the negative root is still in the interval. At height 72 only the positive root is in it. Both integer inputs must eventually be removed.",
    "diagnostic": {
      "question": "Which step in counting the fractional-part solutions needs practice?",
      "choices": {
        "concept": {
          "label": "Turning the equation into integrality",
          "task": "Subtract the two integer floor terms from x²+x. List the possible integer sums of its two fractional parts.",
          "card": "floor-basics"
        },
        "starting": {
          "label": "Finding the branch ranges",
          "task": "Complete the square in x²+x and evaluate the vertex and both endpoint heights."
        },
        "recognition": {
          "label": "Counting roots per integer level",
          "task": "Sketch each monotone branch and determine which levels from 0 through 72 hit both.",
          "card": "casework-method"
        },
        "carelessness": {
          "label": "Keeping integer inputs",
          "task": "Evaluate both fractional parts at an integer x, then count all integers in the closed interval."
        },
        "timing": {
          "label": "Splitting into many unit intervals",
          "task": "Count by the integer value of x²+x instead of separately tracking each floor."
        },
        "connect": {
          "label": "Checking the converse",
          "task": "If x is nonintegral and x²+x is integral, show that the fractional-part sum is positive and below two."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Compare your pre-exclusion count with 130, then check that each of the 17 integer inputs was excluded exactly once."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-algebra-7": {
    "practiceCard": "completing-the-square",
    "insight": "Split 18y² evenly between two squares. Adding their bases produces three positive terms whose product is known.",
    "check": "At (2,1/3,1) both square bases equal 3, and x=6y=2z. Verify the original product before claiming equality.",
    "diagnostic": {
      "question": "Which step in minimizing the quadratic needs practice?",
      "choices": {
        "concept": {
          "label": "Recognizing the two squares",
          "task": "Match 6xy and 12yz to cross terms, then check that the two y² contributions sum to 18y².",
          "card": "completing-the-square"
        },
        "starting": {
          "label": "Combining the squares",
          "task": "Use (u−v)²≥0 to bound u²+v² in terms of u+v.",
          "card": "cauchy-schwarz"
        },
        "recognition": {
          "label": "Applying the fixed product",
          "task": "Multiply x, 6y and 2z and use xyz=2/3. Apply the three-term arithmetic–geometric mean inequality.",
          "card": "am-gm"
        },
        "carelessness": {
          "label": "Mixing up equality conditions",
          "task": "Write both conditions, equality of the two square bases and equality of the three AM–GM terms. Check them on the same triple."
        },
        "timing": {
          "label": "Optimizing three variables directly",
          "task": "Try bounding the single sum x+6y+2z before eliminating any variable from the product constraint."
        },
        "connect": {
          "label": "Showing the bound is attained",
          "task": "Solve x=6y=2z using the known product, then substitute into the original polynomial."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that your candidate minimum is attained by (2,1/3,1) and that your lower bound applies to all feasible triples."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2020-pumac-division-a-algebra-5": {
    "practiceCard": "finite-differences",
    "insight": "Within one square block only the numerator increases. Bound its final value, grouping block indices by their own integer square roots.",
    "check": "At k=1017 the numerator 3(2k−1) is 6099; at 1018 it is 6105. Compare both with 6100 before dividing by 61.",
    "diagnostic": {
      "question": "Which step in finding the first term above 100 needs practice?",
      "choices": {
        "concept": {
          "label": "Removing the partial sum",
          "task": "Subtract the identity at n−1 from the identity at n, then use positivity to determine a₁.",
          "card": "finite-differences"
        },
        "starting": {
          "label": "Finding the block endpoints",
          "task": "For floor(√k)=j write both the first and last integer k. Use the last one to find the maximum.",
          "card": "floor-basics"
        },
        "recognition": {
          "label": "Bounding several blocks together",
          "task": "Substitute aⱼ=(2j−1)/aᵤ into the block maximum and bound its rational factor by j+3 for j≥2."
        },
        "carelessness": {
          "label": "Missing an isolated early crossing",
          "task": "Use the five ranges for floor(√j) to bound every block through j=30 before studying j=31.",
          "card": "casework-method"
        },
        "timing": {
          "label": "Computing all thousand terms",
          "task": "Tabulate only a₁ through a₅ and the largest j in each corresponding range."
        },
        "connect": {
          "label": "Solving the strict inequality",
          "task": "With a₃₁=61/3 compare 6k to 6103 and check the two adjacent candidate indices."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Verify that every block through j=30 stays below 100 and that indices 1017 and 1018 are on opposite sides."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2020-pumac-division-a-algebra-3": {
    "practiceCard": "arithmetic-series",
    "insight": "A witness function may use all residue fractions with denominator n. Once that works, only the range restricts the pair.",
    "check": "For denominator 4, include 2/4 even though 1/2 is counted for another denominator. The requested sum is over pairs.",
    "diagnostic": {
      "question": "Which part of summing the valid fractions needs practice?",
      "choices": {
        "concept": {
          "label": "Constructing a closed image",
          "task": "Take all n residues divided by n. Add two values with the fractional-part rule and identify the residue of the result.",
          "card": "floor-basics"
        },
        "starting": {
          "label": "Respecting the domain size",
          "task": "Explain how n≤2020 lets a function hit all n residue values while giving input 1 the prescribed value."
        },
        "recognition": {
          "label": "Determining the allowable numerator",
          "task": "Use the positivity of m and the half-open image interval to find its range for a fixed n."
        },
        "carelessness": {
          "label": "Discarding unreduced fractions",
          "task": "Compare the pairs (1,2) and (2,4). Decide how many terms the question asks you to count."
        },
        "timing": {
          "label": "Classifying every possible function",
          "task": "For each pair give just one witness image and one way to assign f(1)."
        },
        "connect": {
          "label": "Summing by denominator",
          "task": "Sum m/n for m from 1 to n−1 before adding over n.",
          "card": "arithmetic-series"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that your method counts every proper fraction representation for n=2, 3 and 4, with the repeated value included."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2020-bmt-geometry-8": {
    "practiceCard": "symmedian-lemoine",
    "insight": "Use the median to get an equation for two sines. The reflected median swaps those angles when computing the areas at K.",
    "check": "Match each area with the square of its base: KAB uses 17², KBC uses 14², and KCA uses 12².",
    "diagnostic": {
      "question": "Which step in finding the three area ratios needs practice?",
      "choices": {
        "concept": {
          "label": "Recognizing the reflected median",
          "task": "Draw the median at A and reflect it in the angle bisector. Identify the two angles exchanged by reflection.",
          "card": "symmedian-lemoine"
        },
        "starting": {
          "label": "Using equal areas before reflection",
          "task": "Write the sine-area expressions for ABM and ACM. Cancel their common side AM and equal-area factor.",
          "card": "trig-area"
        },
        "recognition": {
          "label": "Finding the second side-length factor",
          "task": "Write the two areas at K with common side AK and substitute the ratio of sines from the median identity."
        },
        "carelessness": {
          "label": "Permuting area labels",
          "task": "List AB, BC and CA in the same order as KAB, KBC and KCA before squaring."
        },
        "timing": {
          "label": "Computing the symmedian lengths",
          "task": "Try taking a ratio of two triangle areas first. Identify which unknown length cancels."
        },
        "connect": {
          "label": "Reducing the final ratio",
          "task": "Check the gcd of 289, 196 and 144 before adding the entries of the ratio."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that your first-to-third ratio is (17/12)² and that you answer the corrected request for p+q+r."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2020-bmt-discrete-math-8": {
    "practiceCard": "tree-basics",
    "insight": "Trim the hierarchy to people whose own subtree can qualify them as a child of an executive. Its leaves account for disjoint groups of at least 71 people.",
    "check": "With 27 branching vertices, a single full binary tree has 28 leaves. Count Dexter separately and check where the four unused people go.",
    "diagnostic": {
      "question": "Which step in maximizing the number of executives needs practice?",
      "choices": {
        "concept": {
          "label": "Choosing the size threshold",
          "task": "Convert 70 people in a downline to the total size of that person’s subtree, including the person."
        },
        "starting": {
          "label": "Handling Dexter’s unrestricted degree",
          "task": "Delete Dexter and keep one root for each remaining large branch. Use a forest edge count.",
          "card": "tree-basics"
        },
        "recognition": {
          "label": "Relating executives to leaves",
          "task": "Count the forest edges by their parents and again as vertices minus roots. Cancel the one-child vertices."
        },
        "carelessness": {
          "label": "Double-counting descendants",
          "task": "Identify which subtrees in your count are disjoint and which executives lie outside all of them."
        },
        "timing": {
          "label": "Building a sharp example",
          "task": "Start with a full binary tree having 27 branching points. Give each leaf its own qualifying chain.",
          "card": "bound-and-construct"
        },
        "connect": {
          "label": "Reaching exactly 2020 ambassadors",
          "task": "Compute the population of the minimal construction and add its surplus along a chain without affecting existing branching points."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Use your bound to explain why 28 executives would exceed the available population even with one large root."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2021-smt-geometry-4": {
    "practiceCard": "circumradius-area",
    "insight": "Compare circumradii of consecutive similar triangles. The later circumradius is exactly the earlier inradius.",
    "check": "The first term of the sum is 13. The common ratio is smaller than one, so the total must be greater than 13 and finite.",
    "diagnostic": {
      "question": "Which step in summing the nested side lengths needs practice?",
      "choices": {
        "concept": {
          "label": "Choosing the radii to compare",
          "task": "Name the circle that is both tangent to the old triangle and passes through the three new vertices. Which radii does this equate?",
          "card": "circumradius-area"
        },
        "starting": {
          "label": "Finding the original area",
          "task": "Compute the semiperimeter of the 13–14–15 triangle and substitute its four Heron factors."
        },
        "recognition": {
          "label": "Recovering the inradius",
          "task": "Divide the triangle area by its semiperimeter and verify the result by decomposing into three triangles.",
          "card": "inradius-area"
        },
        "carelessness": {
          "label": "Inverting the scale ratio",
          "task": "Compare the later circumradius with the earlier circumradius. Ensure that your factor shrinks the sides."
        },
        "timing": {
          "label": "Constructing every triangle",
          "task": "Use similarity to show r/R has the same value at each stage, independent of how the inscribed triangle is rotated."
        },
        "connect": {
          "label": "Including the original side",
          "task": "Write the first three terms beginning at i=0 and apply the infinite geometric series formula.",
          "card": "geometric-series"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that your total S satisfies S=13+(32/65)S."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2021-smt-geometry-2": {
    "practiceCard": "circular-segment",
    "insight": "The circle radius equals the distance between centers. This makes an equilateral triangle on each side of BD, fixing the sector angles.",
    "check": "The radius should be 85. Each of the two circular segments has sector angle 120° and its triangular part has area √3r²/4.",
    "diagnostic": {
      "question": "Which step in finding the lens area needs practice?",
      "choices": {
        "concept": {
          "label": "Determining the sector angles",
          "task": "Join each circle intersection to the centers. Use the two equilateral triangles to find the full central angle.",
          "card": "circular-segment"
        },
        "starting": {
          "label": "Finding the horizontal offsets",
          "task": "Let the left offset be u. Express the right offset using the difference between the two base lengths."
        },
        "recognition": {
          "label": "Eliminating the altitude",
          "task": "Write the squared-length equations for both legs and subtract to remove h².",
          "card": "pythagorean-theorem"
        },
        "carelessness": {
          "label": "Choosing the diagonal instead of a leg",
          "task": "After finding the left setback, add the short base to get the horizontal component of BD."
        },
        "timing": {
          "label": "Calculating more lengths than needed",
          "task": "Carry r² through the area formula; identify which squared diagonal already gives it."
        },
        "connect": {
          "label": "Finding the triangular part of a segment",
          "task": "For a segment with angle 120°, compute the area of its central triangle from two radii and the sine of their included angle."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Compare your answer divided by r² with 2π/3−√3/2, the lens area for unit radius."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-pumac-division-a-geometry-4": {
    "practiceCard": "circle-equation",
    "insight": "Put A at the origin and AC on the horizontal axis. Both perpendicular feet then have one zero coordinate, and FH is vertical.",
    "check": "The correct J lies below AC and to the right of x=6. Its distance from line FH is horizontal.",
    "diagnostic": {
      "question": "Which part of finding the area of FHJ needs practice?",
      "choices": {
        "concept": {
          "label": "Writing the circumcircle equation",
          "task": "Start with x²+y²=ux+vy through the origin. Substitute the intercepts B and C to determine u and v.",
          "card": "circle-equation"
        },
        "starting": {
          "label": "Finding the coordinates of D",
          "task": "Use the slope of the 60° ray, substitute in the circumcircle, and discard its intersection A.",
          "card": "coordinate-bash"
        },
        "recognition": {
          "label": "Finding the second vertical intersection",
          "task": "Set x=6 in the circle equation. Use the sum of its two y-roots together with the known ordinate of D."
        },
        "carelessness": {
          "label": "Choosing the wrong arc",
          "task": "Mark the center relative to AC. Decide which side of the chord contains the minor arc and test the sign of the ordinate of J."
        },
        "timing": {
          "label": "Computing extra side lengths",
          "task": "Use FH as a vertical base. Which single coordinate of J gives its altitude?"
        },
        "connect": {
          "label": "Getting the horizontal offset",
          "task": "Solve x²−9x+9=0, choose the correct root and subtract 6 before multiplying by half the base.",
          "card": "quadratic-formula"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that FH=2√3 and that the area simplifies to a positive difference of two square-free radicals."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-pumac-division-a-geometry-3": {
    "practiceCard": "thales-theorem",
    "insight": "The circle is symmetric in its diameter line, which is also the A-angle bisector. Find a known point on the circle to reflect.",
    "check": "Since 70/3 is larger than 17, the reflected point on ray AB lies beyond B as required.",
    "diagnostic": {
      "question": "Which step in finding BD needs practice?",
      "choices": {
        "concept": {
          "label": "Putting C on the diameter circle",
          "task": "Explain why the internal and external angle bisectors at C meet at right angles. Apply the diameter-circle criterion.",
          "card": "thales-theorem"
        },
        "starting": {
          "label": "Choosing the axis of reflection",
          "task": "Locate both I and the excenter opposite A on the same line through A. Identify the rays exchanged by that line.",
          "card": "reflect-across-the-line"
        },
        "recognition": {
          "label": "Identifying the second intersection",
          "task": "Prove that B also lies on the circle, and that the image of C lies strictly farther from A than B."
        },
        "carelessness": {
          "label": "Subtracting lengths in the wrong order",
          "task": "Write the ordered points along ray AB. Express BD using AD and AB before inserting any numbers."
        },
        "timing": {
          "label": "Trying to use all three side lengths",
          "task": "Look for a symmetry taking AC to AD, and check which supplied length then drops out."
        },
        "connect": {
          "label": "Using the excenter at the correct vertex",
          "task": "Draw the internal bisector at A and the external one at C. Mark where the excenter opposite A lies."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check whether your value of AD equals AC and whether it selects the circle intersection beyond B."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2022-bmt-discrete-math-9": {
    "practiceCard": "roots-of-unity-filter",
    "insight": "Apply the sign only to the number in the first box. Averaging with the unsigned count removes every odd first-box choice.",
    "check": "The coefficient of x⁴² in (1−x²)⁴² has a minus sign. Test the final remainder separately modulo 41 and 43.",
    "diagnostic": {
      "question": "Which part of the two-box count needs practice?",
      "choices": {
        "concept": {
          "label": "Selecting the even occupancies",
          "task": "Compare 1+(−1)ᵏ for even and odd k. Decide what to divide by after combining the signed and unsigned counts.",
          "card": "roots-of-unity-filter"
        },
        "starting": {
          "label": "Encoding the two independent boxes",
          "task": "Write one binomial factor per box, marking the total degree. Explain how the same sweet can occur in both.",
          "card": "generating-function-method"
        },
        "recognition": {
          "label": "Reducing the high binomial powers",
          "task": "For p=41 and p=43 replace (1+x)ᵖ by 1+xᵖ before extracting the requested degree.",
          "card": "freshmans-dream"
        },
        "carelessness": {
          "label": "Getting the sign of the central term",
          "task": "Select 21 factors of −x² from (1−x²)⁴², and keep their total sign."
        },
        "timing": {
          "label": "Computing enormous binomial coefficients",
          "task": "Work modulo the two prime factors of 42²−1 and identify which small coefficients can reach degree 42."
        },
        "connect": {
          "label": "Recovering N from the two residues",
          "task": "Start with N=2+41t and solve its condition modulo 43.",
          "card": "crt"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check your result for twice the count: it should be 4 modulo 41 and 1 modulo 43."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2022-bmt-discrete-math-8": {
    "practiceCard": "complex-basics",
    "insight": "The recurrence has the real and imaginary parts of one product. The exponent 32 is one more than the modulus, making the multiplier pair with its conjugate.",
    "check": "Multiplying 3+i by 3−i gives 10, matching the first update a₁=10, b₁=0.",
    "diagnostic": {
      "question": "Which step in reducing the 32 updates needs practice?",
      "choices": {
        "concept": {
          "label": "Choosing the complex multiplier",
          "task": "Multiply (a+ib)(3−i) and compare both coefficients with the two recurrence formulas.",
          "card": "complex-basics"
        },
        "starting": {
          "label": "Keeping the initial factor",
          "task": "Write z₀ and z₁. Use them to decide exactly how many multipliers and which initial factor occur in z₃₂."
        },
        "recognition": {
          "label": "Using the prime exponent",
          "task": "Expand (3−i)³¹ modulo 31. Explain why the intermediate binomial coefficients vanish.",
          "card": "freshmans-dream"
        },
        "carelessness": {
          "label": "Tracking the imaginary sign",
          "task": "List the four powers of −i and evaluate its 31st power before recombining."
        },
        "timing": {
          "label": "Iterating 32 times",
          "task": "Compute the 31st power first, then multiply by one more factor to get a real norm."
        },
        "connect": {
          "label": "Decoding the two residues",
          "task": "Read off the real and imaginary coefficients, reduce them separately, and substitute them in 100r+s."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Whether you use a matrix or repeated squaring, check that 32 updates multiply the original pair by 10 modulo 31."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2020-smt-algebra-5": {
    "practiceCard": "vertex-form",
    "insight": "Group the four points by signed height. Each equal-height pair is symmetric about the same vertical axis.",
    "check": "The squared separation is 4·2525=10100. Keep the 10 outside the square root in 10√101.",
    "diagnostic": {
      "question": "Which part of recovering the root separation needs practice?",
      "choices": {
        "concept": {
          "label": "Locating the shared axis",
          "task": "For a horizontal line meeting a parabola twice, identify the midpoint of its two x-values. Repeat at the other height.",
          "card": "vertex-form"
        },
        "starting": {
          "label": "Assigning the signed heights",
          "task": "Sketch an upward-opening parabola intersecting both horizontal levels. Label the two outer intersections."
        },
        "recognition": {
          "label": "Using equal spacing",
          "task": "Place the midpoint at zero and use half the common difference as d. Write all four coordinates in terms of d."
        },
        "carelessness": {
          "label": "Taking the wrong vertical difference",
          "task": "Subtract −2020 from +2020 and compare it with the difference between (3d)² and d²."
        },
        "timing": {
          "label": "Solving for every original coefficient",
          "task": "Shift the axis to zero and determine only the constant of the translated monic quadratic."
        },
        "connect": {
          "label": "Distinguishing a root from the separation",
          "task": "After finding the two opposite roots in shifted coordinates, subtract the negative root from the positive root."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Square your proposed separation and check it against four times the depth of the vertex below the x-axis."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2020-smt-algebra-4": {
    "practiceCard": "factor-remainder-theorem",
    "insight": "The quadratic divides x³+1. Use that identity to reduce all three powers before solving for the coefficients.",
    "check": "Substitute b=−20 and c=24 into the linear remainder. Both its constant and linear terms should be zero.",
    "diagnostic": {
      "question": "Which step in reducing the polynomial needs practice?",
      "choices": {
        "concept": {
          "label": "Using divisibility by the quadratic",
          "task": "Multiply the divisor by x+1, then write the resulting relation modulo the divisor.",
          "card": "factor-remainder-theorem"
        },
        "starting": {
          "label": "Finding the exponent period",
          "task": "Square x³=−1 to obtain a period and reduce the three exponents modulo it.",
          "card": "roots-of-unity"
        },
        "recognition": {
          "label": "Reducing the remaining square",
          "task": "Rewrite −x² with the original quadratic relation, retaining both its linear and constant terms."
        },
        "carelessness": {
          "label": "Losing a minus sign",
          "task": "Write x⁹, x¹⁰ and x¹¹ on separate lines before applying their coefficients."
        },
        "timing": {
          "label": "Solving more equations than needed",
          "task": "Collect just the constant and linear coefficients of the remainder. Set each to zero."
        },
        "connect": {
          "label": "Recovering the requested product",
          "task": "Check the signs and values of b and c separately before multiplying."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Use the two distinct roots of the divisor to explain why a linear remainder that vanishes at both must vanish identically."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2023-pumac-division-a-combinatorics-7": {
    "practiceCard": "cayleys-formula",
    "insight": "Keep only the five hubs at first. Within a block, the chosen wires either connect its two hubs or form two trees, each attached to one hub.",
    "check": "The hub-tree counts should sum to 125 and be symmetric under exchanging near and far edges. A disconnected block still contributes all nine interior houses.",
    "diagnostic": {
      "question": "Which step in counting the power networks needs practice?",
      "choices": {
        "concept": {
          "label": "Recognizing the hub tree",
          "task": "Draw the five hubs and one block of nine other houses. Explain what a minimum network can leave inside that block."
        },
        "starting": {
          "label": "Counting a connected block",
          "task": "Apply the labeled-tree formula to all eleven houses in one block when its hubs are linked through that block.",
          "card": "cayleys-formula"
        },
        "recognition": {
          "label": "Counting a separated block",
          "task": "Add the missing edge between its hubs. Double-count incidences of edges with labeled trees to find the fraction containing that edge.",
          "card": "uniform-overcount"
        },
        "carelessness": {
          "label": "Counting a hub edge twice",
          "task": "Distinguish near edges realized inside a block from direct far edges. Assign each physical wire to exactly one part of your count."
        },
        "timing": {
          "label": "Listing all 125 hub trees",
          "task": "Classify by the number of near edges. For three near edges, split the two deleted cycle edges into adjacent and nonadjacent cases.",
          "card": "casework-method"
        },
        "connect": {
          "label": "Applying the block weights",
          "task": "For k near edges identify how many blocks get the tree count and how many get the two-forest count before reducing modulo 1000."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Test your method by setting every hub-edge weight to one: it should give precisely 125 trees on the five hubs."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2023-pumac-division-a-combinatorics-6": {
    "practiceCard": "stars-and-bars",
    "insight": "Place the zeros first. Each word corresponds to one allocation of the ones among gaps, and choosing two ones in a gap accounts for the quadratic part of its score.",
    "check": "For n=2 the six words give mean 6. Substituting n=22 should give an integer, not just an eligible index.",
    "diagnostic": {
      "question": "Which part of averaging the squared block lengths needs practice?",
      "choices": {
        "concept": {
          "label": "Making the gap model uniform",
          "task": "List the gap counts for the six balanced words when n=2 and show that they are precisely the weak compositions.",
          "card": "stars-and-bars"
        },
        "starting": {
          "label": "Rewriting the square contribution",
          "task": "Count one marked item or an ordered pair of distinct marked items inside a block of length k. Relate that count to k²."
        },
        "recognition": {
          "label": "Extracting a marked-gap coefficient",
          "task": "Multiply the series for a gap with two chosen ones by the ordinary series for the remaining gaps. Take the coefficient of tⁿ.",
          "card": "coefficient-extraction"
        },
        "carelessness": {
          "label": "Counting only the one-blocks",
          "task": "Exchange the two symbols in each word. Compare the expected contributions of zero-blocks and one-blocks.",
          "card": "expected-value"
        },
        "timing": {
          "label": "Enumerating every balanced word",
          "task": "Use symmetry among the n+1 gaps to evaluate one marked gap and multiply."
        },
        "connect": {
          "label": "Maximizing the value instead of the index",
          "task": "Find all possible divisors n+2 of 24 and justify that f increases for the admissible positive n."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check your formula at n=1, n=2 and n=22, and show that no larger n yields an integer."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2019-bmt-geometry-7": {
    "practiceCard": "geometric-probability",
    "insight": "Measure E from the foot of the perpendicular dropped from A, rather than from the midpoint of CD. Symmetry turns half the target angle into a slope.",
    "check": "At E equal to the midpoint of CD the angle is 60°. As E tends to the point directly below A, it tends to zero.",
    "diagnostic": {
      "question": "Which step in finding the probability for the trapezoid needs practice?",
      "choices": {
        "concept": {
          "label": "Locating the angle bisector",
          "task": "Reflect A and E across the vertical symmetry axis. Determine where the intersection of the two reflected lines must lie."
        },
        "starting": {
          "label": "Finding the trapezoid height",
          "task": "Drop a perpendicular from A to the longer base. Use the horizontal offset and unit leg to find h."
        },
        "recognition": {
          "label": "Measuring the half-angle",
          "task": "Measure the horizontal distance from E to the foot below A. Divide that distance by h to obtain the tangent of the half-angle."
        },
        "carelessness": {
          "label": "Losing positions on one side",
          "task": "Compare E one tenth of a unit to either side of the foot below A. Explain why the half-angle is the same."
        },
        "timing": {
          "label": "Splitting the base into many cases",
          "task": "Find the one excluded interval around the parallel position and take its complement.",
          "card": "geometric-probability"
        },
        "connect": {
          "label": "Evaluating the angle threshold",
          "task": "Use tan(45°−30°) to calculate the half-width h·tan 15°.",
          "card": "angle-addition"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that the excluded length is 2√3−3 and that you divide the favorable length by the full base length of 2."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2019-bmt-geometry-2": {
    "practiceCard": "polygon-angle-sums",
    "insight": "Fix one point and aim a ray at another. The angle bound puts every point on one side of the perpendicular through the first point.",
    "check": "Check both halves of an extremal claim: every triangle from the rectangle works, and every attempted five-point set fails.",
    "diagnostic": {
      "question": "Which part of bounding a full set needs practice?",
      "choices": {
        "concept": {
          "label": "Forcing a point onto the hull",
          "task": "Draw the line through P perpendicular to PQ. Show how a point on the side away from Q makes angle QPR obtuse."
        },
        "starting": {
          "label": "Finding a four-point example",
          "task": "Draw a rectangle and inspect each choice of three vertices. Locate the right angle in every case."
        },
        "recognition": {
          "label": "Using the polygon angle sum",
          "task": "Compare the sum of the five hull angles with five right angles. Identify a triple producing the excessive angle.",
          "card": "polygon-angle-sums"
        },
        "carelessness": {
          "label": "Allowing three collinear points",
          "task": "Take three distinct collinear points and inspect the angle at the middle point."
        },
        "timing": {
          "label": "Considering every large set size",
          "task": "Show why ruling out a five-point subset also rules out every set of six or more points."
        },
        "connect": {
          "label": "Connecting the boundary to a vertex",
          "task": "A boundary point which is not a vertex lies on a hull side. Explain why that would produce a forbidden triple."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Test whether your proof handles both a convex pentagon and a point strictly inside the other four."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2022-smt-discrete-4": {
    "practiceCard": "fermats-little-theorem",
    "insight": "The exponent is three times 337. Reduce the 337th power first; the surviving cube has a short binomial expansion.",
    "check": "The strict interval excludes 0 and 1011. The class −1 modulo 337 contains three positive representatives, while the class 0 contains two.",
    "diagnostic": {
      "question": "Which step in checking the false-prime congruence needs practice?",
      "choices": {
        "concept": {
          "label": "Reducing a power modulo 337",
          "task": "Use u³³⁷≡u, including when 337 divides u, then cube both sides.",
          "card": "fermats-little-theorem"
        },
        "starting": {
          "label": "Splitting the original modulus",
          "task": "Factor 1011 into primes and write the condition that must hold at each.",
          "card": "crt"
        },
        "recognition": {
          "label": "Handling the factor 3",
          "task": "Test 0, 1 and −1 modulo 3 under any positive odd power. Apply the result to x and x+1."
        },
        "carelessness": {
          "label": "Including an endpoint",
          "task": "List the positive representatives of the class 0 modulo 337 strictly below 1011. Do the same for −1."
        },
        "timing": {
          "label": "Expanding the full 1011th power",
          "task": "After the exponent reduction expand only the cube and factor the difference."
        },
        "connect": {
          "label": "Combining the local conclusions",
          "task": "Explain why the automatic condition at 3 places no extra restriction on either class modulo 337."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Test x=1 and x=336 in your criterion, then verify how many representatives of each successful class lie in range."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2022-smt-discrete-3": {
    "practiceCard": "geometric-probability",
    "insight": "Plot the two arrival times. Each person must start before the other finishes, imposing one upper and one lower bound.",
    "check": "For your start at 7 AM the friend can start from 6 through 10 AM. A start before 2 AM gives no positive-area overlap.",
    "diagnostic": {
      "question": "Which part of the practice-room probability needs practice?",
      "choices": {
        "concept": {
          "label": "Describing overlap",
          "task": "Write both inequalities saying that each person arrives before the other person leaves.",
          "card": "geometric-probability"
        },
        "starting": {
          "label": "Choosing the sample space",
          "task": "Draw one axis for each arrival time. Use the arrival windows even when a practice session ends outside one."
        },
        "recognition": {
          "label": "Locating the change in slice width",
          "task": "Find the t-value where t−1 first reaches 5 and determine the vertical length on either side."
        },
        "carelessness": {
          "label": "Counting exactly one meeting",
          "task": "Choose which of the five days succeeds before multiplying the corresponding probabilities.",
          "card": "binomial-probability"
        },
        "timing": {
          "label": "Enumerating all meeting patterns",
          "task": "Identify the two possible meeting counts excluded by “at least two” and work with their complement."
        },
        "connect": {
          "label": "Checking the daily probability",
          "task": "Add the triangle area and rectangle area. Divide by the full start-time rectangle before combining days."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check your one-day answer against 1/3 and your five-day probability of at most one meeting against 112/243."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2019-pumac-division-a-number-theory-5": {
    "practiceCard": "multiplicative-order",
    "insight": "A residue repeated infinitely often proves sufficiency. For necessity, build an entire sequence from one residue of maximum order.",
    "check": "Check the two components of the witness separately. Its order modulo 673 must be 672, and its residue modulo 3 must be a unit.",
    "diagnostic": {
      "question": "Which direction of the compactness criterion needs practice?",
      "choices": {
        "concept": {
          "label": "Identifying the relevant group order",
          "task": "Find the order of a primitive root modulo the prime 673. Compare it with the possible orders modulo 3.",
          "card": "multiplicative-order"
        },
        "starting": {
          "label": "Finding equal residues in a sequence",
          "task": "Discard the two primes dividing 2019 and use finitely many residue classes to find an infinite constant-residue subsequence.",
          "card": "pigeonhole"
        },
        "recognition": {
          "label": "Constructing a counterexample sequence",
          "task": "Choose a unit residue of order 672 and apply the theorem on primes in arithmetic progressions.",
          "card": "dirichlet-primes-progression"
        },
        "carelessness": {
          "label": "Assuming every integer residue contains primes",
          "task": "Specify the witness modulo 3 and modulo 673 so it is coprime to 2019 before invoking the progression theorem.",
          "card": "crt"
        },
        "timing": {
          "label": "Searching individual n",
          "task": "Determine which n are divisible by every possible unit order. Sum the resulting arithmetic progression below 4038."
        },
        "connect": {
          "label": "Reversing the quantifiers",
          "task": "For a nonmultiple of 672, describe one infinite prime sequence for which every choice of n terms fails."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Explain both why every sequence works for n=672 and how a chosen sequence defeats n=336."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2019-pumac-division-a-number-theory-3": {
    "practiceCard": "digit-sum-carries",
    "insight": "Whole decades expose the obstruction. Advancing their index by one can preserve its digit sum modulo 11 only through a carry chain.",
    "check": "The digit sums at 999980 and 1000019 are 44 and 11. Verify that neither boundary can belong to the run.",
    "diagnostic": {
      "question": "Which part of finding the first 38-number run needs practice?",
      "choices": {
        "concept": {
          "label": "Characterizing a full decade",
          "task": "List the ten digit sums for 10q through 10q+9. Which starting residue makes all ten nonzero modulo 11?"
        },
        "starting": {
          "label": "Finding an unavoidable aligned block",
          "task": "Remove the partial decade at each end of a 38-number interval. How many complete decades must remain?"
        },
        "recognition": {
          "label": "Measuring the carry chain",
          "task": "Increment a number with t trailing nines and derive the change in digit sum, including the digit before the nines.",
          "card": "digit-sum-carries"
        },
        "carelessness": {
          "label": "Locating the start instead of the middle",
          "task": "Work backward from the first full decade. Test the ten unit digits in the preceding decade."
        },
        "timing": {
          "label": "Searching integers one by one",
          "task": "Solve 9t≡1 modulo 11, then write the smallest nonnegative decade index ending in that many nines."
        },
        "connect": {
          "label": "Proving first occurrence",
          "task": "Explain why any earlier run must either use an earlier complete pair or cross the forbidden number immediately before this run."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Test both endpoints just outside your proposed run and count the 38 interior numbers by decades."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2021-bmt-algebra-10": {
    "practiceCard": "double-summation",
    "insight": "One sum counts square-free kernels of integers. In the other, taking a difference isolates the triples whose product is exactly n.",
    "check": "For n=60, τ(60²)=5·3·3=45 and the change is 238−270. At n=68 even τ(n²)=45 would give change zero.",
    "diagnostic": {
      "question": "Which part of analyzing the first difference needs practice?",
      "choices": {
        "concept": {
          "label": "Evaluating the diagonal terms",
          "task": "Write each positive integer through n as its square-free part times its largest square factor. Count how often each integer contributes.",
          "card": "double-summation"
        },
        "starting": {
          "label": "Choosing what to group together",
          "task": "In fₙ(ij) introduce the square-free variable k. State the condition on the product ijk."
        },
        "recognition": {
          "label": "Splitting a prime exponent",
          "task": "For pᵉ dividing the product, consider separately whether k uses a copy of p. Count the ordered splits of the remaining exponent.",
          "card": "exponent-tracking"
        },
        "carelessness": {
          "label": "Taking the first difference",
          "task": "Compute 2n²−2(n−1)² and check which product layer in the triple sum survives."
        },
        "timing": {
          "label": "Testing all hundred values",
          "task": "Bound the divisor count of the square from the possible prime-exponent patterns below 101. Find where even the upper bound stops working.",
          "card": "number-of-divisors"
        },
        "connect": {
          "label": "Certifying the maximum",
          "task": "Factor each integer from 61 through 67 and compare its τ(n²) with the threshold for a negative difference."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check your formula for the change at 60 against −32, then justify why no n from 61 through 100 can qualify."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2021-bmt-algebra-9": {
    "practiceCard": "root-transformations",
    "insight": "A cube root supplies a family of factors. To prove necessity, reverse just one factor and compare its product with its reversal.",
    "check": "At n=2 the whole quadratic is cyclotomic. A proper factor first occurs at n=5.",
    "diagnostic": {
      "question": "Which step in proving the reducibility criterion needs practice?",
      "choices": {
        "concept": {
          "label": "Reversing just one factor",
          "task": "Write F=GH and K=GH*. Show directly that both products with their reversals are equal.",
          "card": "root-transformations"
        },
        "starting": {
          "label": "Reading the central coefficient",
          "task": "Multiply a polynomial by its coefficient reversal and collect terms of total degree n. Identify a sum of squares."
        },
        "recognition": {
          "label": "Recovering the signs",
          "task": "Use both the sum of the coefficient squares and K(1). List the possibilities for the signs of the three nonzero coefficients."
        },
        "carelessness": {
          "label": "Forgetting the quadratic exception",
          "task": "For n=2 test whether the proposed divisor has strictly smaller degree than the original polynomial."
        },
        "timing": {
          "label": "Testing all exponents separately",
          "task": "Subtract the reciprocal trinomial at a common nonzero root. Reduce the original equation to a quadratic in that root.",
          "card": "roots-of-unity"
        },
        "connect": {
          "label": "Forcing the middle exponent",
          "task": "In K times its reversal, a term of degree one requires a linear term in one of the factors. Determine both possible positions for the middle monomial."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that your argument excludes noncyclotomic factorizations when n is 0 or 1 modulo 3."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-smt-general-17": {
    "practiceCard": "expected-value",
    "insight": "Balance the expected gain of one inch against losing one third of the current height. The resulting change is linear in the height plus a constant.",
    "check": "From height 15 the next height is 16 or 10. Their weighted mean is 15 even though neither outcome equals 15.",
    "diagnostic": {
      "question": "Which step in keeping the expected sandcastle height constant needs practice?",
      "choices": {
        "concept": {
          "label": "Weighting gains and losses",
          "task": "Write the change under each outcome at height h, then multiply each change by its probability.",
          "card": "expected-value"
        },
        "starting": {
          "label": "Interpreting the collapse",
          "task": "If the height is 15, calculate the amount lost and the remaining height separately."
        },
        "recognition": {
          "label": "Finding the fixed starting height",
          "task": "Set the expected one-scoop change to zero. Solve for the current height."
        },
        "carelessness": {
          "label": "Confusing the mean with an outcome",
          "task": "List the two possible heights one scoop after starting at 15 and compute their mean with the given weights."
        },
        "timing": {
          "label": "Building a large outcome tree",
          "task": "Average the one-step formula using mₙ as the current expected height. This gives one recurrence for all scoops.",
          "card": "states-recursion-prob"
        },
        "connect": {
          "label": "Proving the condition for every scoop",
          "task": "Substitute mₙ=15 into the recurrence and use the starting value to complete induction."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check whether your method makes the expected change positive below 15 and negative above 15."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-smt-general-13": {
    "practiceCard": "casework-method",
    "insight": "The outermost string AE is as unrestricted as the four adjacent strings. Only the other five can cross.",
    "check": "The empty pattern is included. With two diagonals sharing a vertex, the pentagon is already triangulated.",
    "diagnostic": {
      "question": "Which part of counting the noncrossing light patterns needs practice?",
      "choices": {
        "concept": {
          "label": "Translating semicircles into chords",
          "task": "Compare the endpoint orders for AC with BD and for AE with BD. Draw both examples on a pentagon.",
          "card": "bijection-method"
        },
        "starting": {
          "label": "Finding the independent strings",
          "task": "List the four adjacent pairs and the pair enclosing every other string. Check each is compatible with all strings."
        },
        "recognition": {
          "label": "Counting pairs of diagonals",
          "task": "Fix a shared vertex and draw its two diagonals. Count how many different pairs this produces.",
          "card": "casework-method"
        },
        "carelessness": {
          "label": "Missing the empty diagonal set",
          "task": "List possible numbers of diagonals starting at zero. Decide how many ways realize the zero case."
        },
        "timing": {
          "label": "Testing all string subsets",
          "task": "First remove the five freely selectable strings. Count only the possible subsets of the other five."
        },
        "connect": {
          "label": "Ruling out three diagonals",
          "task": "Draw a compatible pair. Locate the three triangular regions and try to insert a new diagonal without crossing either drawn one."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Separate your patterns by zero, one, or two diagonals and compare the counts with 32, 160 and 160."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2022-pumac-division-a-number-theory-4": {
    "practiceCard": "crt-solution-counting",
    "insight": "On the units, x/y recovers the common parameter. Treat multiples of 17 separately before using division.",
    "check": "Modulo 289, there are 17 choices for each nonunit coordinate, including zero. Any such pair satisfies the congruence.",
    "diagnostic": {
      "question": "Which part of counting solutions to the cusp congruence needs practice?",
      "choices": {
        "concept": {
          "label": "Finding a reversible parametrization",
          "task": "Set t=x/y for units. Compute its square and cube using x²=y³, then recover t from your proposed pair.",
          "card": "bijection-method"
        },
        "starting": {
          "label": "Splitting the composite modulus",
          "task": "Factor 2023 into coprime prime powers. Write down the local equation at each factor.",
          "card": "crt-solution-counting"
        },
        "recognition": {
          "label": "Recognizing the nonunit pairs",
          "task": "Reduce the equation modulo 17. Show that if one coordinate vanishes, the other does too."
        },
        "carelessness": {
          "label": "Dividing by a multiple of 17",
          "task": "Try x=y=17 modulo 289. Check the equation and explain why x/y cannot serve as its parameter."
        },
        "timing": {
          "label": "Listing every solution modulo 289",
          "task": "Count units by subtracting the multiples of 17, then count the nonunit coordinate choices independently."
        },
        "connect": {
          "label": "Recombining ordered pairs",
          "task": "Given a pair at each local modulus, reconstruct x from its two residues and do the same for y."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check your local totals against 7 modulo 7 and 561 modulo 289 before multiplying."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2022-pumac-division-a-number-theory-3": {
    "practiceCard": "uniform-overcount",
    "insight": "Assign each prime to a labeled slot first. Discard ties before sorting within the two pairs.",
    "check": "With two distinct primes, 16 assignments minus four ties of each kind leaves eight, or two after dividing by four.",
    "diagnostic": {
      "question": "Which part of counting the ordered prime products needs practice?",
      "choices": {
        "concept": {
          "label": "Using the pair-swap symmetry",
          "task": "Start with an assignment with both pairs unequal. Write all four orderings and identify the one satisfying both inequalities.",
          "card": "uniform-overcount"
        },
        "starting": {
          "label": "Assigning the primes",
          "task": "For one prime list its possible slots, then repeat independently for each of the other primes."
        },
        "recognition": {
          "label": "Counting a tied pair",
          "task": "If a=b>1, what happens to a prime divisor of a in abcd? Determine how many slots remain when a=b.",
          "card": "complementary-counting"
        },
        "carelessness": {
          "label": "Subtracting overlapping ties",
          "task": "Set a=b and c=d simultaneously. Compare the resulting product with the prescribed product."
        },
        "timing": {
          "label": "Reducing the large powers",
          "task": "Use moduli 8 and 125. Reduce exponents only for the factor on which the base is a unit.",
          "card": "eulers-theorem"
        },
        "connect": {
          "label": "Recovering the residue modulo 1000",
          "task": "Start with 112 modulo 125. Check the modulus 8 condition and use coprimality to establish uniqueness."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Apply your counting formula to the product of two different primes and list the two admissible tuples."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2023-bmt-discrete-math-8": {
    "practiceCard": "multiplicative-functions",
    "insight": "Split the divisor sum over coprime factors before iterating the recurrence. Each prime then has only two divisors.",
    "check": "For k=1, the formula gives (1+2)(1+3)(1+5)=72, the sum of the divisors of 30.",
    "diagnostic": {
      "question": "Where did the iterated divisor sum become difficult?",
      "choices": {
        "concept": {
          "label": "Justifying multiplicativity",
          "task": "For coprime a and b write a divisor of ab as uv. Factor a summand using multiplicativity at the previous stage.",
          "card": "multiplicative-functions"
        },
        "starting": {
          "label": "Starting the induction",
          "task": "Check the constant base function at ab and at a and b. Compute the value at 1 for every later stage."
        },
        "recognition": {
          "label": "Finding the prime recurrence",
          "task": "List the divisors of p and substitute them into the definition of the next stage."
        },
        "carelessness": {
          "label": "Losing the constant term",
          "task": "Write S₀(p), S₁(p) and S₂(p). Count how many terms occur at stage 30.",
          "card": "geometric-series"
        },
        "timing": {
          "label": "Evaluating every divisor at every stage",
          "task": "Replace the calculation at 30 by three calculations at primes, then use exponentiation modulo 1001."
        },
        "connect": {
          "label": "Dividing after modular reduction",
          "task": "To check the sum for 5, multiply the proposed residue by 4 and compare it with 5³¹−1 modulo 1001."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Compare your computation at k=1 with 72, then check the three factors separately at k=30."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2023-bmt-discrete-math-6": {
    "practiceCard": "crt-solution-counting",
    "insight": "An lcm divides 2023 exactly when each gcd does. Test the prime exponents against the factorization of 2023.",
    "check": "Check that x+17 divisible by 7 just once is allowed. The forbidden class for that factor has modulus 49.",
    "diagnostic": {
      "question": "Which step in counting the admissible integers needs practice?",
      "choices": {
        "concept": {
          "label": "Extracting a fixed gcd",
          "task": "Subtract x+17 from x+1732 and factor the constant difference.",
          "card": "euclidean-algorithm"
        },
        "starting": {
          "label": "Interpreting the lcm condition",
          "task": "Compare each gcd separately with 7·17². List one restriction for each prime that could occur too often."
        },
        "recognition": {
          "label": "Choosing between 7 and 49",
          "task": "Try x+17=7 and x+17=49 in the second gcd. Determine when its 7-exponent first becomes too large."
        },
        "carelessness": {
          "label": "Shifting a forbidden residue",
          "task": "Solve x+17≡0 modulo 5 and modulo 49. Count the remaining options separately."
        },
        "timing": {
          "label": "Looping over all x",
          "task": "Build a single period using 2, 3, 5 and 49. Multiply the allowable class counts.",
          "card": "crt-solution-counting"
        },
        "connect": {
          "label": "Handling the strict endpoints",
          "task": "Use the interval from zero through one less than the upper bound. Check whether zero would contribute."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check your count in the first 1470 residues against 384 before summing prime factors."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2019-smt-geometry-5": {
    "practiceCard": "prism-pyramid-volumes",
    "insight": "When the prism lies on its side, inspect a hexagonal end. The waterline lies halfway between the bottom edge and the widest horizontal chord.",
    "check": "The top of the water strip is wider than s and narrower than 2s. Its average width should be 5s/4.",
    "diagnostic": {
      "question": "Which part of comparing water volumes after the turn needs practice?",
      "choices": {
        "concept": {
          "label": "Choosing the two prism cross-sections",
          "task": "Identify the perpendicular extrusion length for the water’s hexagonal base before the turn and its trapezoidal end after the turn.",
          "card": "prism-pyramid-volumes"
        },
        "starting": {
          "label": "Locating the waterline",
          "task": "Compute the apothem of the regular hexagon and compare it with the given water depth.",
          "card": "regular-hexagon-area"
        },
        "recognition": {
          "label": "Finding the upper width of the strip",
          "task": "Mark the widths at the bottom edge and the horizontal midline. Interpolate to the halfway height along the straight sides."
        },
        "carelessness": {
          "label": "Using the top width for the whole strip",
          "task": "Average the two parallel widths before multiplying by the depth."
        },
        "timing": {
          "label": "Carrying radicals through both volumes",
          "task": "Keep the common depth as d until the two volume expressions are equated. Identify factors that cancel."
        },
        "connect": {
          "label": "Distinguishing the prism height from the water depth",
          "task": "Label the distance between the hexagonal ends h even when the prism lies horizontally. Use it as the length of the water prism."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Calculate your strip’s area divided by sd and check that the result lies between one and three halves."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2019-smt-geometry-4": {
    "practiceCard": "tangent-chord-angle",
    "insight": "The common tangent transfers an angle at each contact. Use the equal base angles in triangle MPN to connect the two transfers.",
    "check": "Write the correspondence P↔M, M↔N, Q↔Q. Check which side appears once in each ratio before multiplying.",
    "diagnostic": {
      "question": "Which part of the two-circle similarity needs practice?",
      "choices": {
        "concept": {
          "label": "Applying the tangent–chord theorem at M",
          "task": "Mark the angle between MN and MQ and identify the angle on the first circle that subtends chord MQ.",
          "card": "tangent-chord-angle"
        },
        "starting": {
          "label": "Using the given equal lengths",
          "task": "In triangle MPN mark the angles opposite MN and PN. Record their common value before subtracting any angles."
        },
        "recognition": {
          "label": "Transferring the second angle",
          "task": "Subtract the matching angles from the equal base angles, then use the tangent at N to identify the remaining angle in triangle MNQ."
        },
        "carelessness": {
          "label": "Reversing the side correspondence",
          "task": "Write the two triangles in matching vertex order. Pair PQ, MQ and NQ before forming a proportion.",
          "card": "triangle-similarity"
        },
        "timing": {
          "label": "Introducing circle radii unnecessarily",
          "task": "Try to establish two equal angle pairs before assigning variables to any lengths other than PQ, QM and QN."
        },
        "connect": {
          "label": "Recovering the requested square",
          "task": "Cross-multiply the two corresponding side ratios so that QM appears twice on the same side."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Use your computed QM to check whether PQ/QM and QM/QN agree."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2019-pumac-division-a-algebra-7": {
    "practiceCard": "generating-function-method",
    "insight": "Sum in n first with m fixed. The correction at m=1 is exactly canceled by the exceptional initial coefficient at (0,0).",
    "check": "The inner ratio between rows at t=1/3 is 2/5. The original factor 3ᵐ changes the outer common ratio to 6x/5.",
    "diagnostic": {
      "question": "Which step in evaluating the double series needs practice?",
      "choices": {
        "concept": {
          "label": "Encoding a row of the recurrence",
          "task": "Multiply the recurrence by tⁿ, sum for n≥2 and identify the factor 1−t−t² on the left.",
          "card": "generating-function-method"
        },
        "starting": {
          "label": "Starting the row m=0",
          "task": "Use a₀,₀=1 and a₀,₁=0 to compute the numerator of the first row series."
        },
        "recognition": {
          "label": "Accounting for the exceptional second column",
          "task": "For m=1 write out the shift of the m=0 row explicitly. Match the missing term with a₁,₁t."
        },
        "carelessness": {
          "label": "Dropping the factor 3ᵐ",
          "task": "Rewrite the summand as a product of a power depending on m and a power depending on n before substituting t."
        },
        "timing": {
          "label": "Computing the coefficients one by one",
          "task": "Evaluate the recurrence between row generating functions directly at 1/3. Find the ratio between consecutive row sums."
        },
        "connect": {
          "label": "Checking convergence at the proposed root",
          "task": "Compute the outer common ratio for x=−1/6 and compare its magnitude to one.",
          "card": "geometric-series"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check the first two coefficients of your outer series against F₀(1/3) and 3F₁(1/3)."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2019-pumac-division-a-algebra-4": {
    "practiceCard": "completing-the-square",
    "insight": "Rearrange the inequality so its right side is one minus a square. Only two nonnegative integer multipliers can remain in the recurrence.",
    "check": "Check the recurrence at n=1 and the inequality with a=b=0 in each case. The value f(0) matters.",
    "diagnostic": {
      "question": "Which step in determining f(b+100) needs practice?",
      "choices": {
        "concept": {
          "label": "Bounding the recurrence multiplier",
          "task": "Complete the square in 2√u−u and use the fact that f(b) is a nonnegative integer.",
          "card": "completing-the-square"
        },
        "starting": {
          "label": "Using the zero-multiplier case",
          "task": "Set f(b)=0 in the recurrence for n>0. Which index could still give function value zero?"
        },
        "recognition": {
          "label": "Integrating the odd increments",
          "task": "When f(b)=1, sum the first n positive odd numbers and recover f(0) from f(1)."
        },
        "carelessness": {
          "label": "Treating a function value as its index",
          "task": "For each formula solve f(b)=v for b before substituting into f(b+100)."
        },
        "timing": {
          "label": "Searching many possible functions",
          "task": "Make one row for each possible v, recording the recurrence, the starting value and a witness.",
          "card": "casework-method"
        },
        "connect": {
          "label": "Checking the inequality is attainable",
          "task": "Try a=b=0 in each candidate function. Evaluate the two sides without discarding the equality case."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check whether your formulas include a function with f(0)=0 and one with f(0)=1, and calculate their two distinct outputs."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-bmt-algebra-10": {
    "practiceCard": "roots-of-unity",
    "insight": "Remove the common phase first. The five possible shifts of c give all fifth roots, and opposite shifts of b then have opposite q-values.",
    "check": "Verify that (−6)⁵ is 1 modulo 101 and that 40·37 and 62·85 give the two required numerators modulo 101.",
    "diagnostic": {
      "question": "Which part of reducing the 125-factor product needs practice?",
      "choices": {
        "concept": {
          "label": "Multiplying over the five c-values",
          "task": "Evaluate the polynomial with roots the five fifth roots at −q. Keep the sign from its odd degree.",
          "card": "products-over-roots"
        },
        "starting": {
          "label": "Removing the common rotation",
          "task": "Factor ωᵃ and rewrite both other exponents relative to a. Count the total power contributed by this factor for one fixed a."
        },
        "recognition": {
          "label": "Rewriting the secant term",
          "task": "Express cos θ as (z+1/z)/2 and simplify 1−z sec θ.",
          "card": "eulers-formula"
        },
        "carelessness": {
          "label": "Pairing opposite index differences",
          "task": "Replace z by its reciprocal in (1−z²)/(1+z²). Multiply the two resulting fifth-power terms, keeping their signs."
        },
        "timing": {
          "label": "Expanding the entire integer product",
          "task": "Verify a nontrivial fifth root modulo 101 and use it to evaluate just q₁ and q₂.",
          "card": "roots-of-unity"
        },
        "connect": {
          "label": "Checking modular division",
          "task": "For each proposed q multiply it by 1+z² modulo 101. Recover the numerator before raising q to the tenth power."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Group your result into five identical products, one for each a. Check the contribution from b=a separately."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2022-pumac-division-a-geometry-2": {
    "practiceCard": "ellipse-properties",
    "insight": "Equal areas fix the radius. The two foci form a chord, so their separation can never exceed its diameter.",
    "check": "At the proposed maximum check the strict order of the semiminor axis, focal radius and semimajor axis. This gives an actual third point.",
    "diagnostic": {
      "question": "Which step in maximizing the ellipse eccentricity needs practice?",
      "choices": {
        "concept": {
          "label": "Converting eccentricity to semiaxes",
          "task": "Write the focal distance in terms of the two semiaxes, then express the minor-to-major ratio using e.",
          "card": "ellipse-properties"
        },
        "starting": {
          "label": "Getting a universal bound from a chord",
          "task": "Draw any circle through the two foci and compare their separation to its diameter.",
          "card": "circle-basics"
        },
        "recognition": {
          "label": "Using equal areas",
          "task": "Set πR² equal to the ellipse area and divide the chord inequality by the square of the semimajor axis."
        },
        "carelessness": {
          "label": "Introducing an extraneous root",
          "task": "Use x=e² and its interval [0,1) before squaring x≤√(1−x). Identify which quadratic root can be the maximum."
        },
        "timing": {
          "label": "Solving for the third point in coordinates",
          "task": "At equality use a circle centered on the ellipse center. Compare its radius with the distances to the two axis vertices."
        },
        "connect": {
          "label": "Proving the upper bound is reached",
          "task": "Trace one quadrant between the two axis vertices and explain why a nonaxial point lies on the centered circle."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check whether your candidate provides an ellipse and three distinct points giving a genuine circumcircle of the required area."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2021-smt-number-theory-6": {
    "practiceCard": "euclidean-algorithm",
    "insight": "Order the triple. Then the largest minus three must divide the difference of the two smaller numbers, but the full spread is at most three.",
    "check": "Verify both repeated-minimum triples and count their products once, regardless of permutations.",
    "diagnostic": {
      "question": "Which step in narrowing the symmetric gcd system needs practice?",
      "choices": {
        "concept": {
          "label": "Using the gcd of a difference",
          "task": "Explain why gcd(a,b) divides b−a and apply this to c−3.",
          "card": "euclidean-algorithm"
        },
        "starting": {
          "label": "Bounding the spread",
          "task": "Order a≤b≤c and use the formula for c to compare c with a."
        },
        "recognition": {
          "label": "Eliminating three distinct values",
          "task": "Combine the bound on c−a with strict ordering to bound b−a. Compare this with the smallest possible c−3."
        },
        "carelessness": {
          "label": "Keeping an impossible repeated maximum",
          "task": "Set b=c in the equation defining a. Compare its value with the assumed ordering."
        },
        "timing": {
          "label": "Listing possibilities for all three variables",
          "task": "After forcing a=b, substitute c=a+3 and simplify the one remaining gcd."
        },
        "connect": {
          "label": "Checking the surviving values",
          "task": "For each of a=4 and a=6, form c=a+3 and verify the original three equations before multiplying."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Use your case list to check why permutations do not change the number of distinct products."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2021-smt-number-theory-4": {
    "practiceCard": "sum-of-divisors",
    "insight": "For two distinct primes the divisor sum uses plus signs where the totient uses minus signs. Their sum isolates n.",
    "check": "Subtract n itself to obtain the proper-divisor sum. Cross-check the result by adding 1, 43 and 47.",
    "diagnostic": {
      "question": "Which step in finding the proper-divisor sum needs practice?",
      "choices": {
        "concept": {
          "label": "Classifying the four divisors",
          "task": "Apply the divisor-count formula. Write the two possible prime-exponent patterns before evaluating σ or φ.",
          "card": "number-of-divisors"
        },
        "starting": {
          "label": "Writing the two arithmetic functions",
          "task": "For n=pq with different primes, expand (p+1)(q+1) and (p−1)(q−1).",
          "card": "eulers-totient"
        },
        "recognition": {
          "label": "Eliminating the unwanted prime sum",
          "task": "Add the expanded expressions and identify the term involving n that survives."
        },
        "carelessness": {
          "label": "Including n among the proper divisors",
          "task": "Write the divisor set for 43·47 and cross out the one excluded by the word proper.",
          "card": "sum-of-divisors"
        },
        "timing": {
          "label": "Factoring 2112 and 1932 separately",
          "task": "Try their sum in the distinct-prime case and their difference in the prime-cube case."
        },
        "connect": {
          "label": "Excluding the prime cube",
          "task": "For n=p³ compute σ−φ and bound its required value between the evaluations at p=9 and p=10."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Verify that the n obtained by your method has four divisors and reproduces both given function values."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2021-smt-number-theory-3": {
    "practiceCard": "number-of-divisors",
    "insight": "The map d↦n/d reverses the list of six divisors. Track the index of 3 before using a as an index.",
    "check": "List all six divisors of 45 and of 75. Check both appearances of a in the question for each.",
    "diagnostic": {
      "question": "Which step in relating divisor values and positions needs practice?",
      "choices": {
        "concept": {
          "label": "Using the six-divisor condition",
          "task": "Factor six into allowable products of exponent-plus-one values. Which shape can contain both primes 3 and 5?",
          "card": "number-of-divisors"
        },
        "starting": {
          "label": "Locating 3 in the sorted list",
          "task": "Use n/3 being a divisor to place 3 in the list. Count how many positive integers can precede it."
        },
        "recognition": {
          "label": "Pairing a divisor with its complement",
          "task": "Write the indices from one to six in reverse order. Identify the position of n/3 for each possible position of 3."
        },
        "carelessness": {
          "label": "Confusing the third divisor with its index",
          "task": "If the third divisor were 3, compare the required index of n/3 with its actual complementary index."
        },
        "timing": {
          "label": "Searching six-divisor numbers individually",
          "task": "Once 3 and 5 are both required, distribute the two possible exponents and test just those candidates."
        },
        "connect": {
          "label": "Verifying both candidates",
          "task": "For each suggested n, check that its fifth divisor is n/3 and its third divisor really is 5."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Show why a number with any additional prime factor cannot survive your list of candidates."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2020-bmt-algebra-10": {
    "practiceCard": "vector-dot-product",
    "insight": "Complete the squares in the denominator first. Each length belongs to a vector with second coordinate one, and the next length is the same expression at the next index.",
    "check": "The first vector is vertical. The directions approach the positive horizontal axis, so the total angle must be a quarter-turn.",
    "diagnostic": {
      "question": "Which step in summing the inverse cosines needs practice?",
      "choices": {
        "concept": {
          "label": "Reading a cosine from the fraction",
          "task": "Compute the dot product and lengths of (a−2,1) and (2a−2,1). Compare numerator and denominator separately.",
          "card": "vector-dot-product"
        },
        "starting": {
          "label": "Finding the repeated expression under the radicals",
          "task": "Complete the square in each quadratic and replace 2aₖ by aₖ₊₁."
        },
        "recognition": {
          "label": "Turning consecutive angles into a telescoping sum",
          "task": "Write the first three angles as differences of vector directions. Mark the two endpoint directions left over.",
          "card": "telescoping"
        },
        "carelessness": {
          "label": "Assigning the wrong sign to an angle",
          "task": "As k increases, decide which way the vectors turn. Explain why the principal arccosine equals the earlier direction minus the later one."
        },
        "timing": {
          "label": "Evaluating inverse cosines one at a time",
          "task": "Draw the first three vectors from the origin and compare the sum of adjacent angles with their total sweep."
        },
        "connect": {
          "label": "Passing to the floor",
          "task": "Determine the limiting direction before multiplying by 100. Bound 50π between consecutive integers."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Test your partial sum for one term against the angle from (0,1) to (2,1), then identify the limiting endpoint."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2020-bmt-algebra-9": {
    "practiceCard": "cubes-minus-3abc",
    "insight": "Encode a triple as a+bt+ct² at the three roots of t³=3. Squaring preserves a product of one and can move the coefficients into the required range.",
    "check": "Use t³=3 and t⁴=3t when squaring. Evaluate the resulting integer triple in the original equation before invoking uniqueness.",
    "diagnostic": {
      "question": "Which step in growing a two-digit solution needs practice?",
      "choices": {
        "concept": {
          "label": "Recognizing the three-cube identity",
          "task": "Take x=a, y=b∛3, z=c∛9 and expand the three conjugate linear factors of x³+y³+z³−3xyz.",
          "card": "cubes-minus-3abc"
        },
        "starting": {
          "label": "Finding a small starting point",
          "task": "Use c=2 and try a and b near c∛9 and c∛3. Check (4,3,2) directly before imposing the two-digit condition."
        },
        "recognition": {
          "label": "Seeing why squaring preserves the equation",
          "task": "Square each of the three conjugate factors and multiply them. What happens to a product equal to one?",
          "card": "roots-of-unity"
        },
        "carelessness": {
          "label": "Reducing the fourth power incorrectly",
          "task": "Write t³ and t⁴ in the basis 1,t,t², then collect the three coefficients of the square."
        },
        "timing": {
          "label": "Testing all two-digit triples",
          "task": "Work with the small seed first. Check whether a single squaring already puts every coefficient between 10 and 99."
        },
        "connect": {
          "label": "Deciding when the witness suffices",
          "task": "Read the uniqueness clause, verify the digits and equation for the constructed triple, and explain why a search for further triples is unnecessary."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check any proposed ordered coefficients against the weighted cubic before summing the unordered entries."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2022-smt-geometry-3": {
    "practiceCard": "nine-point-circle",
    "insight": "The altitude feet identify the circle. Its other three points on those same lines are midpoints between the vertices and H.",
    "check": "The new side lengths are one half of the original ones, so the two areas must be in ratio one to four.",
    "diagnostic": {
      "question": "Which step in finding the area of the midpoint triangle needs practice?",
      "choices": {
        "concept": {
          "label": "Identifying the circle through the feet",
          "task": "List the three families of points on the nine-point circle. Which family lies on the altitudes besides the feet?",
          "card": "nine-point-circle"
        },
        "starting": {
          "label": "Choosing the center of dilation",
          "task": "Draw H and the segments AH, BH and CH. Identify the image of each vertex under a scale factor of one half about H."
        },
        "recognition": {
          "label": "Matching I, J and K to the vertices",
          "task": "On altitude AD mark its known intersection D. Which midpoint on that same line must be its second intersection?"
        },
        "carelessness": {
          "label": "Halving the area only once",
          "task": "Use the side-length scale to compute the area scale, then apply it to the original area.",
          "card": "similar-figures-ratios"
        },
        "timing": {
          "label": "Calculating all three second intersections",
          "task": "Look for a single transformation sending the three vertices to the requested points before introducing coordinates."
        },
        "connect": {
          "label": "Evaluating the original area",
          "task": "Compute the semiperimeter and the four factors in Heron’s formula for sides 13, 14 and 15.",
          "card": "triangle-13-14-15"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that the three side lengths your construction gives are half the original side lengths, up to their order."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2020-pumac-division-a-combinatorics-3": {
    "practiceCard": "multiset-permutations",
    "insight": "A retained piece is always a rectangle containing the center. A cut changes just one of its four margins, whose possible histories are fixed.",
    "check": "If all four margins use two cuts, the count is 8!/(2!)⁴. If none does, the count is 4!.",
    "diagnostic": {
      "question": "Which part of counting the cuts around the center needs practice?",
      "choices": {
        "concept": {
          "label": "Counting interleavings of the margin cuts",
          "task": "Write a word with one letter per cut and one letter type per margin. Divide the factorial by the repeats of each doubled letter.",
          "card": "multiset-permutations"
        },
        "starting": {
          "label": "Identifying independent choices",
          "task": "Mark the squares strictly to each side of the center. Draw a cut and identify the single margin it shortens."
        },
        "recognition": {
          "label": "Classifying a two-square margin",
          "task": "List the ways for its length to decrease strictly from two to zero. Record how many cuts each requires."
        },
        "carelessness": {
          "label": "Forgetting which margins were doubled",
          "task": "Before counting orders, choose the particular k margins that take two cuts."
        },
        "timing": {
          "label": "Building the whole rectangle after every cut",
          "task": "For one fixed pattern of doubled margins, reconstruct the gridline from each letter of a margin word."
        },
        "connect": {
          "label": "Checking the endpoint cases",
          "task": "Compute the contributions when k=0 and k=4 separately. Use these to check the denominator of the interleaving formula."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Try the same rule on a three-by-three bar and explain why all four single-margin moves can occur in any order."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2020-pumac-division-a-combinatorics-2": {
    "practiceCard": "casework-method",
    "insight": "The 1-coin and 4-coin single out one round each. After these rounds are fixed, only the placements of the 2-coin need counting.",
    "check": "The final totals identify every labeled coin. Multiply by 6! only after counting schedules for one assignment.",
    "diagnostic": {
      "question": "Which part of counting the five coin draws needs practice?",
      "choices": {
        "concept": {
          "label": "Splitting by exceptional rounds",
          "task": "Mark the one appearance of the 1-coin and the one absence of the 4-coin in a five-row table. Separate coincident and distinct rows.",
          "card": "casework-method"
        },
        "starting": {
          "label": "Determining how many rounds there are",
          "task": "Sum the six target dot totals and divide by the number of dots added in each draw."
        },
        "recognition": {
          "label": "Filling the coincident-round case",
          "task": "Fix both exceptional events in the same row. Check why each of the five rounds has one slot for either the 2- or 3-coin."
        },
        "carelessness": {
          "label": "Treating the two exceptional rows as unordered",
          "task": "When the rows differ, label which contains the 1-coin and which omits the 4-coin before counting the ordered choices."
        },
        "timing": {
          "label": "Enumerating every full draw sequence",
          "task": "In the distinct-round case fill the two special rounds first. Count where the one remaining appearance of the 2-coin can go."
        },
        "connect": {
          "label": "Recovering labels from dot totals",
          "task": "Explain why a finished schedule identifies its 0- through 5-coins uniquely, then count assignments to the six distinct coins.",
          "card": "permutations-combinations"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "With the labeled totals fixed, check whether your two case counts add to 110."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2021-bmt-discrete-math-8": {
    "practiceCard": "total-expectation",
    "insight": "Subtract every digit from 9. Its expected gap halves at each step, and later gaps also carry less decimal weight.",
    "check": "The first-place expected gap is 4.5/10. Each subsequent contribution is one twentieth of its predecessor.",
    "diagnostic": {
      "question": "Which step in computing the expected decimal needs practice?",
      "choices": {
        "concept": {
          "label": "Averaging the next digit conditionally",
          "task": "If the current gap is d, list all possible next gaps. Find their arithmetic mean before averaging over d.",
          "card": "total-expectation"
        },
        "starting": {
          "label": "Finding a quantity with a simpler update",
          "task": "Subtract each digit from nine and translate the printed transition rule into a rule for this gap."
        },
        "recognition": {
          "label": "Combining the two shrinkage factors",
          "task": "Track one factor from the expected gap and one from its decimal position to get the common ratio.",
          "card": "geometric-series"
        },
        "carelessness": {
          "label": "Putting the first digit in the units place",
          "task": "Write the contribution from p₀ explicitly and check its denominator against the printed decimal point."
        },
        "timing": {
          "label": "Calculating all ten digit probabilities at every step",
          "task": "Use just the conditional mean of the gap. Explain why its next unconditional mean needs no probability table."
        },
        "connect": {
          "label": "Passing from finitely many digits to the full decimal",
          "task": "Bound the total value hidden beyond the first m digits, then explain what happens to that bound."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Evaluate your formula for just one and two digits. Check that the expected omitted tail can fit in the remaining decimal places."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2021-bmt-discrete-math-7": {
    "practiceCard": "recursive-counting",
    "insight": "Prove the first move of an optimal path before counting reverse paths. Otherwise a number can be reached more than once.",
    "check": "Write down the levels of exact cost zero, one and two. The odd predecessor formula would wrongly put 1 at level two.",
    "diagnostic": {
      "question": "Which step in counting numbers by their shortest route needs practice?",
      "choices": {
        "concept": {
          "label": "Counting by exact distance",
          "task": "Draw reverse edges of costs one and two from a number k. Group the children by total cost instead of counting all paths.",
          "card": "recursive-counting"
        },
        "starting": {
          "label": "Proving immediate halving is optimal",
          "task": "From 2k compare incrementing 2j times before halving with halving first and incrementing j times."
        },
        "recognition": {
          "label": "Finding the odd predecessor",
          "task": "Solve (n+1)/2=k for odd n and count both operations it takes n to reach k."
        },
        "carelessness": {
          "label": "Creating a reverse edge from 1 to itself",
          "task": "Separate the terminal state before using the odd-child formula. Check every number at distance at most two."
        },
        "timing": {
          "label": "Testing every starting integer",
          "task": "After establishing the forced first moves, tabulate exact-distance counts from three through twelve."
        },
        "connect": {
          "label": "Explaining why two paths cannot double-count a number",
          "task": "Given a child, use its parity to recover the parent uniquely. Explain why adding the two source levels is valid."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Compare your counts at distances three and four with explicitly generated shortest routes, then justify the general recurrence."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2023-pumac-division-a-geometry-4": {
    "practiceCard": "perpendicular-bisector-locus",
    "insight": "Reflecting across AM exchanges X and Y. The perpendicular bisector places both above or below the midpoint of DM, so one squared distance suffices.",
    "check": "Check the two contributions separately: the product AD·AM is 20, and the squared circle radius is 16.",
    "diagnostic": {
      "question": "Which part of computing the bisector-chord product needs practice?",
      "choices": {
        "concept": {
          "label": "Using the symmetry of X and Y",
          "task": "Draw the two intersections on the perpendicular bisector of DM and reflect the picture across AM. Which two lengths agree?",
          "card": "perpendicular-bisector-locus"
        },
        "starting": {
          "label": "Choosing coordinates on the bisector",
          "task": "Put A at zero with D and M at d and m. Give the axial coordinate of the midpoint of XY."
        },
        "recognition": {
          "label": "Eliminating the unknown chord height",
          "task": "Write AX² and MX² using the same height. Subtract the squares and simplify the difference of squared half-sums."
        },
        "carelessness": {
          "label": "Matching corresponding sides in the similar triangles",
          "task": "Mark the angles at A in triangles ABD and AMC and the two angles subtending AC. Write the proportion giving AD·AM.",
          "card": "triangle-similarity"
        },
        "timing": {
          "label": "Trying to find both AD and AM",
          "task": "Look for the product of these lengths in the coordinate expression. Compute that product directly from the side proportion."
        },
        "connect": {
          "label": "Computing the arc-midpoint radius",
          "task": "Find cos A from the three sides. Halve the apex angle in isosceles triangle BMC to relate MB to half of BC.",
          "card": "law-of-cosines"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Use your value for AX to compute AX²−MB². Check whether it equals AB·AC."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2023-smt-geometry-1": {
    "practiceCard": "regular-dodecagon",
    "insight": "Compare the squared distances between adjacent tips. The shared original vertex gives two unit sides and an included angle for each distance.",
    "check": "The inner dodecagon has squared side 2−√3. Use it as the denominator when forming the ratio of areas.",
    "diagnostic": {
      "question": "Which part of comparing the two tip dodecagons needs practice?",
      "choices": {
        "concept": {
          "label": "Finding the dodecagon angle",
          "task": "Use the central angle of a regular twelve-gon to obtain its interior angle.",
          "card": "regular-dodecagon"
        },
        "starting": {
          "label": "Picking two sides to compare",
          "task": "At one original vertex mark the two neighboring outer tips and the two neighboring inner tips."
        },
        "recognition": {
          "label": "Choosing the angles between the tip rays",
          "task": "Subtract the two equilateral angles from the interior angle for the inner rays. Use the exterior region for the outer pair."
        },
        "carelessness": {
          "label": "Dividing by the original area",
          "task": "Name both polygons in the requested ratio. Which pair of tips determines the denominator side?"
        },
        "timing": {
          "label": "Taking unnecessary square roots",
          "task": "Use the cosine rule to compute each squared side directly. Keep both values squared in the area calculation.",
          "card": "law-of-cosines"
        },
        "connect": {
          "label": "Using similarity to compare areas",
          "task": "Explain why a 30-degree rotation takes each tip to the next and why area scales as the square of a side.",
          "card": "similar-figures-ratios"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "If you used circumradii, check that the square of your outer-to-inner radius ratio equals the ratio of squared side lengths."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2023-smt-discrete-5": {
    "practiceCard": "constructive-counting",
    "insight": "Choose the largest sets first. At each step compare the required size with the number of unused elements in each successive gap.",
    "check": "For S₅={1,2,3,4,5}, S₄={1,2,3,4}, S₃={1,2,3}, list all four valid pairs before counting singletons.",
    "diagnostic": {
      "question": "Which step in choosing the nested-or-disjoint sets needs practice?",
      "choices": {
        "concept": {
          "label": "Ordering the construction",
          "task": "Choose the largest set and record its complement size. Count the choices left for the next-largest set.",
          "card": "constructive-counting"
        },
        "starting": {
          "label": "Forcing the first three sets into a chain",
          "task": "Compare the size of S₃ with the complement of S₅ and with the single element of S₅ outside S₄."
        },
        "recognition": {
          "label": "Finding the extra pair outside the chain",
          "task": "Write down the complement of S₅. Check its relation to each of S₃, S₄ and S₅."
        },
        "carelessness": {
          "label": "Admitting a pair that crosses a boundary",
          "task": "Try a pair with one point in S₃ and one in S₄ outside S₃. Test the intersection condition with S₃."
        },
        "timing": {
          "label": "Listing families starting from singletons",
          "task": "Fix one chain of sizes five, four and three. Count all completions of sizes two and one for that chain."
        },
        "connect": {
          "label": "Showing that every singleton works",
          "task": "Pick a point in any one of the regions and check its intersection with each larger set."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Use the chain {1,…,5}, {1,…,4}, {1,2,3} and verify that your method counts exactly 28 completions."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2023-smt-discrete-3": {
    "practiceCard": "legendres-formula",
    "insight": "Pull one five from each factor. Before counting further fives, count the twos in the resulting factorial quotient.",
    "check": "The quotient includes 60. Its denominator must stop at 59!, and there are 220−60+1 terms.",
    "diagnostic": {
      "question": "Which part of counting trailing zeros in the stepped product needs practice?",
      "choices": {
        "concept": {
          "label": "Counting powers of two in a factorial",
          "task": "Add the floors of 220 divided by successive powers of two. Stop when the quotient first becomes zero.",
          "card": "legendres-formula"
        },
        "starting": {
          "label": "Rewriting the arithmetic progression",
          "task": "Divide the first and last factors by five. Write the resulting consecutive product as a quotient of factorials."
        },
        "recognition": {
          "label": "Choosing the limiting prime",
          "task": "Compare the exact number of twos with the lower bound on fives from the extracted factors.",
          "card": "trailing-zeros"
        },
        "carelessness": {
          "label": "Dropping the first multiple",
          "task": "Check that 60 survives when you expand your factorial quotient. Verify its inclusive term count."
        },
        "timing": {
          "label": "Counting every factor of five",
          "task": "Keep one guaranteed five from each term. Determine how many twos you would need before any additional fives matter."
        },
        "connect": {
          "label": "Accounting for higher powers of two",
          "task": "Pick a multiple of eight in the range and track which floor-sum terms count its first three factors of two."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Test your method on 300·305·310 and compare its counted twos and fives with direct factorization."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2023-smt-algebra-7": {
    "practiceCard": "linear-recurrence",
    "insight": "The product of the two characteristic roots is the ratio of successive determinants. Their sum then follows from one early term.",
    "check": "The squared separation is 17/4. Take its positive square root to get the requested difference.",
    "diagnostic": {
      "question": "Which step in recovering the two characteristic roots needs practice?",
      "choices": {
        "concept": {
          "label": "Deriving a recurrence from the two powers",
          "task": "Write the monic quadratic with roots r₁ and r₂. Multiply its identity by powers of each root, then combine the two sequences.",
          "card": "linear-recurrence"
        },
        "starting": {
          "label": "Computing the next sequence term",
          "task": "Use the determinant equation at n=1. Substitute F₀ and F₁ before solving for F₂."
        },
        "recognition": {
          "label": "Finding the product without guessing the roots",
          "task": "Expand Fₙ₊₂Fₙ−Fₙ₊₁² using the recurrence. Compare the result with the previous determinant."
        },
        "carelessness": {
          "label": "Losing the alternating sign",
          "task": "Write the first two prescribed determinants in order. Divide the second by the first to determine the sign of the root product."
        },
        "timing": {
          "label": "Solving for the two coefficients a and b",
          "task": "Use the root sum and product as unknowns in the recurrence; the initial amplitudes are unnecessary."
        },
        "connect": {
          "label": "Converting a discriminant to a difference",
          "task": "Expand (r₁−r₂)² in the root sum and product, then take the positive square root.",
          "card": "vietas-quadratic"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that your recurrence reproduces F₂=7/2 and changes the sign of the determinant at every step."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2023-smt-algebra-4": {
    "practiceCard": "vietas-quadratic",
    "insight": "Exponentiating the sum turns it into a product. For each k, only the product of the two positive quadratic roots is needed.",
    "check": "At k=2 the factor is 3/4. Keep it in the partial product to check the lower endpoint.",
    "diagnostic": {
      "question": "Which step in collapsing the product of exponential roots needs practice?",
      "choices": {
        "concept": {
          "label": "Taking the product of the two roots",
          "task": "Substitute u=2ˣ and use the constant term of the monic quadratic to obtain its root product.",
          "card": "vietas-quadratic"
        },
        "starting": {
          "label": "Converting the sum of exponents",
          "task": "Write 2 raised to x₁+x₂ as a product and extend this step over all k.",
          "card": "log-rules"
        },
        "recognition": {
          "label": "Factoring the product for cancellation",
          "task": "Write 1−1/k² as two neighboring-integer fractions. Line up the first three factors of each product.",
          "card": "telescoping"
        },
        "carelessness": {
          "label": "Including inadmissible transformed roots",
          "task": "Check the sign of the smaller root at k=2 and explain why it stays positive for every later k."
        },
        "timing": {
          "label": "Computing individual logarithms",
          "task": "For k=3 find the product of the two transformed roots directly. Use that step for all indices."
        },
        "connect": {
          "label": "Identifying the surviving endpoints",
          "task": "Write the last factors for k=2023 in both chains. Keep track of the initial denominator 2 in the increasing chain."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Replace 2023 by 3 and verify your expression against the four explicit transformed roots."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2023-smt-algebra-3": {
    "practiceCard": "smoothing-method",
    "insight": "Two unlike moves reach the same rectangle in either order. Their cost difference reveals which dimension should grow first.",
    "check": "From a 3-by-2 rectangle, compare both routes to 4-by-3 and check the difference against twice the imbalance.",
    "diagnostic": {
      "question": "Which part of proving the cheapest chocolate-bar schedule needs practice?",
      "choices": {
        "concept": {
          "label": "Finding a comparison that preserves dimensions",
          "task": "Write the cost of two unlike moves in both orders from a w-by-h rectangle. Subtract and factor.",
          "card": "smoothing-method"
        },
        "starting": {
          "label": "Tracking which length sets the price",
          "task": "Draw a rectangle with more columns than rows. Label the cost of adding one row and of adding one column."
        },
        "recognition": {
          "label": "Turning a local saving into a global proof",
          "task": "If the longer side grows again, locate the next move that increases the shorter side. Slide it left across those moves and track each saving."
        },
        "carelessness": {
          "label": "Counting the endpoint squares twice",
          "task": "Write the terms for growing from 1-by-1 to 3-by-3. Identify which squares are paid once and which are paid twice."
        },
        "timing": {
          "label": "Enumerating complete schedules",
          "task": "Calculate the minimum cost of a single transition from k-by-k to the next square, then sum over k."
        },
        "connect": {
          "label": "Handling the tie at a square",
          "task": "Compare the two ways to leave a square and return to the next one. Explain what may be chosen freely."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Test your claimed optimum for a 4-by-4 target and give a lower bound attained by your proposed schedule."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-bmt-geometry-9": {
    "practiceCard": "incenter-excenter-lemma",
    "insight": "The arc midpoint centers circle IBC. Its position across BC determines which half of the secant through M is longer.",
    "check": "Both 14 and 56 solve the chord-product equation. Use the position of the chord midpoint before adding a distance to AP.",
    "diagnostic": {
      "question": "Which part of the incenter-circle and median argument needs practice?",
      "choices": {
        "concept": {
          "label": "Finding the center of circle IBC",
          "task": "Draw the arc midpoint of BC opposite A. Use the incenter–excenter lemma to identify three equal distances from it.",
          "card": "incenter-excenter-lemma"
        },
        "starting": {
          "label": "Relating the power from A to the triangle sides",
          "task": "Apply Ptolemy to A, B, the arc midpoint and C. Use the equal chords to express AK in terms of the radius and the side sum.",
          "card": "ptolemys-theorem"
        },
        "recognition": {
          "label": "Using the second power relation at M",
          "task": "Write the intersecting-chord product for BC and PQ. Combine it with the known length PQ.",
          "card": "power-of-a-point"
        },
        "carelessness": {
          "label": "Interchanging MP and MQ",
          "task": "Project the circle center onto AM. Decide which side of M contains this chord midpoint before assigning the distances."
        },
        "timing": {
          "label": "Trying to solve for the sides individually",
          "task": "Use the median to get b²+c² and the secant to get bc. Combine these directly into the square of the side sum.",
          "card": "apollonius-theorem"
        },
        "connect": {
          "label": "Justifying the secant order",
          "task": "Use the positive power at A and the negative power at the chord midpoint M of BC. Locate P and Q on the ray from A through M."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Test both possible median lengths against the location of the circle center relative to BC. Identify what eliminates the longer median."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-smt-general-12": {
    "practiceCard": "modular-basics",
    "insight": "Squaring gives the same residue at equal distances on either side of 1000. Find the smallest positive root to determine the largest.",
    "check": "For any candidate above 968 the reflected positive root would be less than 32. Its square would have to be 24.",
    "diagnostic": {
      "question": "Which part of finding the largest modular square root needs practice?",
      "choices": {
        "concept": {
          "label": "Seeing the reflection of a root",
          "task": "Expand (1000−x)² and compare its remainder modulo 1000 with x².",
          "card": "modular-basics"
        },
        "starting": {
          "label": "Looking for the smallest positive root",
          "task": "Write the first two nonnegative numbers with remainder 24 after division by 1000. Test each for being square."
        },
        "recognition": {
          "label": "Turning the minimum into the maximum",
          "task": "Draw the interval from 0 to 1000 and reflect 32 about its midpoint. Explain why the order of positive roots reverses."
        },
        "carelessness": {
          "label": "Subtracting the square instead of its root",
          "task": "Identify which of 1024 and 32 solves the original congruence before applying the reflection."
        },
        "timing": {
          "label": "Enumerating residue classes modulo 8 and 125",
          "task": "Try first to certify the smallest root by examining only squares below 1025."
        },
        "connect": {
          "label": "Proving that a larger root is impossible",
          "task": "Assume a root lies strictly between your answer and 1000. Bound its reflected root and identify the only possible square there."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Use your list of solutions to check that the smallest and largest sum to 1000 and that no smaller positive root works."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2023-pumac-division-a-geometry-5": {
    "practiceCard": "power-of-a-point",
    "insight": "The two endpoint powers contain the same factor 1−k. Taking their square roots expresses both pieces of BC using that one factor.",
    "check": "The resulting tangent segments should be 9 and 12. Check their sum and compare their squares with the two secant products.",
    "diagnostic": {
      "question": "Which step in finding the parallel chord length needs practice?",
      "choices": {
        "concept": {
          "label": "Choosing the tangent–secant products",
          "task": "At B trace the secant through D and A. Write the power once using that secant and once using BT. Repeat at C.",
          "card": "power-of-a-point"
        },
        "starting": {
          "label": "Introducing one scale for both sides",
          "task": "Use DE parallel to BC to compare triangles ADE and ABC. Write their three equal ratios.",
          "card": "triangle-similarity"
        },
        "recognition": {
          "label": "Combining the two tangent lengths",
          "task": "Take the positive square roots of both power equations. Use the fact that T is on segment BC to combine them."
        },
        "carelessness": {
          "label": "Confusing AD with BD",
          "task": "Mark the portion AD as k times AB. Express the remaining portion BD before forming the power product."
        },
        "timing": {
          "label": "Calculating the angle bisector length",
          "task": "Work only from B and C. Identify the common factor in the expressions for BT² and CT² and solve for it directly."
        },
        "connect": {
          "label": "Converting the scale to the requested integer",
          "task": "Multiply the scale by 21, reduce the fraction, then add its numerator and denominator."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Use your proposed DE to infer the common scale and predict both tangent lengths. Check that they fill BC."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2023-pumac-division-a-geometry-3": {
    "practiceCard": "isosceles-tetrahedron",
    "insight": "Folding preserves all six edge lengths. The matching pairs fit the three pairs of parallel face diagonals joining alternate corners of a box.",
    "check": "The four omitted corners together occupy two thirds of the box. The required tetrahedron occupies the other third.",
    "diagnostic": {
      "question": "Which step in recovering the volume from the folded net needs practice?",
      "choices": {
        "concept": {
          "label": "Recognizing equal opposite edges",
          "task": "Label each edge of the folded tetrahedron by its length in the flat net. Match the three pairs that share no endpoint.",
          "card": "isosceles-tetrahedron"
        },
        "starting": {
          "label": "Choosing a box for the folded solid",
          "task": "Mark alternate corners of a rectangular box. Check that each segment between selected corners is a face diagonal."
        },
        "recognition": {
          "label": "Recovering the box dimensions",
          "task": "Write three pair sums of squared box lengths. Add two and subtract the remaining one to isolate one doubled square."
        },
        "carelessness": {
          "label": "Using the original triangle’s full side lengths",
          "task": "Trace DG and EF back to the flat sheet. Compare both lengths to the original side AB."
        },
        "timing": {
          "label": "Computing a dihedral angle",
          "task": "Use only edge lengths: match all three face diagonals, then compute the volume of the enclosing box."
        },
        "connect": {
          "label": "Explaining the factor of one third",
          "task": "Compute one omitted tri-rectangular corner pyramid as base times height divided by three. Subtract four of them from the box.",
          "card": "prism-pyramid-volumes"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Use your volume and the area of one folded face to recover a height. Explain which plane that height is perpendicular to."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-smt-discrete-8": {
    "practiceCard": "primitive-roots",
    "insight": "The nonzero residues form a cycle of length 256. A power sum selects coefficient indices by their divisibility by powers of two.",
    "check": "The single index 256 is a group by itself. Its coefficient must be zero, while the constant coefficient has 257 choices.",
    "diagnostic": {
      "question": "Which step in counting the cool polynomials needs practice?",
      "choices": {
        "concept": {
          "label": "Evaluating a power sum in the finite field",
          "task": "Write the nonzero residues as consecutive powers of a primitive root and sum the resulting geometric progression.",
          "card": "primitive-roots"
        },
        "starting": {
          "label": "Handling the constant term",
          "task": "Evaluate the sum for a constant polynomial directly, including the input zero. Compare it with a positive-degree monomial."
        },
        "recognition": {
          "label": "Removing the quantifier over j",
          "task": "Rewrite 256 dividing ij as a condition on i involving gcd(256,j). List the possible divisors that result."
        },
        "carelessness": {
          "label": "Counting nested equations as unrelated restrictions",
          "task": "Subtract the condition for multiples of 2d from the condition for multiples of d. Which coefficient indices remain?"
        },
        "timing": {
          "label": "Checking 256 exponents individually",
          "task": "Group the positive indices by their exact power of two. Locate 1, 2, 6, 128 and 256 in these groups."
        },
        "connect": {
          "label": "Proving the coefficient count is sufficient",
          "task": "Choose all but one coefficient freely in each group and solve for the last. Rebuild every nested sum from the group sums."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Repeat your count over the field modulo 5 with degrees below 5. Locate the free constant and the three nonempty index groups."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-smt-discrete-7": {
    "practiceCard": "eulers-totient",
    "insight": "Test the numerator at each prime factor of the common denominator. Only one prime leaves a relation between A and B.",
    "check": "For any legal A, exactly six residues modulo 70 work for B, and each appears twice in the allowed interval.",
    "diagnostic": {
      "question": "Which part of counting the reducible sums needs practice?",
      "choices": {
        "concept": {
          "label": "Counting legal numerators",
          "task": "Compute φ(60) from the prime factors and explain why the interval for A contains two copies of every unit class.",
          "card": "eulers-totient"
        },
        "starting": {
          "label": "Choosing the denominator for the cancellation test",
          "task": "Find the least common multiple of 60 and 70 and write down the numerator it gives.",
          "card": "gcd-lcm-product"
        },
        "recognition": {
          "label": "Eliminating three candidate primes",
          "task": "Reduce 7A+6B modulo 2, 3 and 7. For each reduction identify the input coprimality that keeps it nonzero."
        },
        "carelessness": {
          "label": "Counting all residues modulo five",
          "task": "Check that A and B cannot be 0 modulo 5. For a fixed legal A, determine the single allowable residue for B."
        },
        "timing": {
          "label": "Trying every pair of numerators",
          "task": "Work modulo 70 for B. Combine its required residue modulo 5 with the units modulo 14."
        },
        "connect": {
          "label": "Accounting for the range ending at 139",
          "task": "Extend the range to 140 and show why the extra endpoint contributes zero. Count complete periods."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Fix A=1 and list the six permitted values of B in the first block of 70. Use the congruence to check your general count."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-smt-discrete-6": {
    "practiceCard": "indicator-variables",
    "insight": "After multiplication, the first block has no sign magnet. Every later block is equally likely to have either sign.",
    "check": "When the expression starts with two multiplication signs, the first block is 6. Its increase over the one-multiplication case is 4.",
    "diagnostic": {
      "question": "Which part of the magnet expectation needs practice?",
      "choices": {
        "concept": {
          "label": "Conditioning on the multiplication slots",
          "task": "Fix the positions of both multiplication signs. Pair each arrangement of the other signs with the one that interchanges plus and minus.",
          "card": "total-expectation"
        },
        "starting": {
          "label": "Deciding what multiplies before signs are applied",
          "task": "Write one example having two neighboring multiplication signs and one having separated multiplications. Mark the resulting blocks."
        },
        "recognition": {
          "label": "Expressing the first block as increments",
          "task": "Write the block value using its baseline 1 and indicators for the first slot and the first two slots both being multiplication.",
          "card": "indicator-variables"
        },
        "carelessness": {
          "label": "Treating the two slots as independent",
          "task": "After using a multiplication magnet in slot one, count the multiplication magnets and total magnets still available for slot two."
        },
        "timing": {
          "label": "Enumerating the signed expressions",
          "task": "Ignore everything after the first signed boundary. List just the three possible values of the initial product."
        },
        "connect": {
          "label": "Checking cancellation for a later block",
          "task": "Fix its factors and swap all four sign magnets. Identify its two contributions in the paired expressions."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Group your outcomes by their initial multiplication run and compare the mean within each group with its initial product."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-bmt-discrete-math-7": {
    "practiceCard": "inclusion-exclusion",
    "insight": "Label a possible start by its G. The first gap must contain exactly one I, while the gap after the next G needs at least one.",
    "check": "For starts at the first and third G, the two required positive gaps are different. Compare that intersection with two consecutive starts.",
    "diagnostic": {
      "question": "Which part of counting strings that contain GIGI needs practice?",
      "choices": {
        "concept": {
          "label": "Counting an occurrence in gap coordinates",
          "task": "Fix one internal gap at one and reserve one I in the next gap. Count the remaining allocations.",
          "card": "stars-and-bars"
        },
        "starting": {
          "label": "Choosing candidate starts",
          "task": "Number the four G’s from left to right. Identify which can begin GIGI and which two gaps each start constrains."
        },
        "recognition": {
          "label": "Recognizing repeated counts",
          "task": "Write the three-event inclusion–exclusion formula and mark which pair intersections involve consecutive starts.",
          "card": "inclusion-exclusion"
        },
        "carelessness": {
          "label": "Forcing both gaps to equal one",
          "task": "Try a string beginning GIGII. Which of its first two relevant gaps is allowed to contain more than one I?"
        },
        "timing": {
          "label": "Listing all 330 strings",
          "task": "Make one row for a single start, consecutive starts, separated starts and all three starts. Count free I’s and free gaps in each row."
        },
        "connect": {
          "label": "Restoring the triple intersection",
          "task": "Fix all three internal gaps at one and require a trailing I. Split the remaining I’s between the two end gaps."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Test your rule on GIGIGIGIIII. Count how many starts it has and check that its net contribution is one."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2023-pumac-division-a-algebra-7": {
    "practiceCard": "lagrange-interpolation-formula",
    "insight": "Interpolation gives both the constant term to average and a leading coefficient to test. Average over all tuples first, then remove the unique lower-degree interpolant.",
    "check": "The all-ones tuple gives h=1 and leading coefficient zero. Remove its fifth power from the total before dividing by 119.",
    "diagnostic": {
      "question": "Which step in the exact-degree average needs practice?",
      "choices": {
        "concept": {
          "label": "Reading the constant term from five values",
          "task": "Evaluate each Lagrange basis polynomial at zero to recover the weights 5, −10, 10, −5, 1.",
          "card": "lagrange-interpolation-formula"
        },
        "starting": {
          "label": "Counting the unrestricted sample",
          "task": "List the possible values of f at each node. Multiply their counts, then test whether the all-ones tuple really has degree four."
        },
        "recognition": {
          "label": "Deciding which mixed terms survive",
          "task": "Average each factor over its own root set. Record the allowed exponents for b, c, d and e before expanding.",
          "card": "roots-of-unity-filter"
        },
        "carelessness": {
          "label": "Forgetting the multinomial factors",
          "task": "For the term containing b²c³ compute both the multinomial coefficient and the powers of its two weights.",
          "card": "multinomial-theorem"
        },
        "timing": {
          "label": "Testing the degree of 120 interpolants separately",
          "task": "Use the fourth finite difference at the five equally spaced nodes as a single test for loss of degree."
        },
        "connect": {
          "label": "Proving that only the constant tuple drops out",
          "task": "Compare the magnitude of the imaginary part of 6c with the largest possible contribution from −4d+e. Then repeat the argument with c real."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Evaluate your counting rule on f=1 and state exactly how the numerator and denominator of the unrestricted mean must change."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-smt-geometry-5": {
    "practiceCard": "coordinate-bash",
    "insight": "With the legs as axes, the only needed center coordinates are the inradius and one third of the vertical leg.",
    "check": "The line through B has negative slope. X and Y lie in opposite quadrants, so their separation uses the full differences 6 and 10.",
    "diagnostic": {
      "question": "Which part of locating X and Y on the parallel needs practice?",
      "choices": {
        "concept": {
          "label": "Turning the picture into coordinates",
          "task": "Put the right-angle vertex at the origin and put both legs on positive coordinate axes. Mark the projections before writing the parallel line.",
          "card": "coordinate-bash"
        },
        "starting": {
          "label": "Finding the incenter’s distance from B along AB",
          "task": "Find the hypotenuse, then evaluate the right-triangle inradius and locate the foot D.",
          "card": "right-triangle-inradius"
        },
        "recognition": {
          "label": "Locating the centroid’s projection",
          "task": "Average the three vertex heights. Transfer the resulting height to E on the vertical leg.",
          "card": "centroid-division"
        },
        "carelessness": {
          "label": "Using the wrong sign for the parallel",
          "task": "Walk from D to E and record the signs of the horizontal and vertical changes before writing the slope."
        },
        "timing": {
          "label": "Computing unused coordinates",
          "task": "Write only the fixed x-coordinate on ID and the fixed y-coordinate on GE. Intersect each line with the parallel."
        },
        "connect": {
          "label": "Seeing why the length doubles",
          "task": "Compare the horizontal and vertical components of the displacement from X to Y with those from D to E."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check whether your construction puts B at the midpoint of XY and gives BY=DE."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-smt-geometry-4": {
    "practiceCard": "law-of-sines",
    "insight": "Use the circumradius in triangle OAB′ to find AB′ before applying the cosine rule in that same triangle.",
    "check": "Substitute x=4√3 into x²+1+√3x. It should give the square of the chord length, 61.",
    "diagnostic": {
      "question": "Which step in finding the unknown equilateral side needs practice?",
      "choices": {
        "concept": {
          "label": "Using the circumradius to get a side",
          "task": "In triangle OAB′, pair the side AB′ with the angle at O and write the extended sine rule.",
          "card": "law-of-sines"
        },
        "starting": {
          "label": "Choosing which triangle to draw",
          "task": "Draw only OA, OB and the two possible rays OB′ perpendicular to OB. Put a unit tick on OB′."
        },
        "recognition": {
          "label": "Choosing between the two angles",
          "task": "Combine the 60-degree angle with the right angle in each direction. Keep the one that is obtuse."
        },
        "carelessness": {
          "label": "Getting the sign of the cross term",
          "task": "Evaluate cos 150° before expanding the cosine rule for AB′².",
          "card": "law-of-cosines"
        },
        "timing": {
          "label": "Solving for both equilateral triangles at once",
          "task": "Get AB′ from the circumradius first. How many unknown side lengths still occur in triangle OAB′?"
        },
        "connect": {
          "label": "Keeping the geometric root",
          "task": "Factor the side-length quadratic and check which root is compatible with OA being a distance."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Use your proposed length to compute AB′, then recover the circumradius from the angle opposite it."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2023-pumac-division-a-combinatorics-4": {
    "practiceCard": "generating-function-method",
    "insight": "A unit lost at an early step costs several units at position nine. The Fibonacci weights turn the endpoint into a weighted sum of independent deficits.",
    "check": "The two weights of one belong to different positions. With only those weights available, there are fifteen ways to make fourteen.",
    "diagnostic": {
      "question": "Which step in counting the sub-Fibonacci sequences needs practice?",
      "choices": {
        "concept": {
          "label": "Encoding the weighted choices",
          "task": "For a deficit of weight w, write a generating function allowing zero or more copies. Identify the coefficient that encodes the endpoint.",
          "card": "generating-function-method"
        },
        "starting": {
          "label": "Choosing what to measure at each position",
          "task": "At step i subtract the actual term from the permitted maximum. Recover the next term from this difference and its two predecessors."
        },
        "recognition": {
          "label": "Finding the deficit weights",
          "task": "Decrease the third term alone by one and take every later term at its permitted maximum. Track the loss through position nine."
        },
        "carelessness": {
          "label": "Merging the two unit weights",
          "task": "Allocate a deficit of two between positions eight and nine. List all three allocations and compare their sequences."
        },
        "timing": {
          "label": "Enumerating every sequence separately",
          "task": "Keep counts for totals zero through fourteen. Introduce one weight at a time, updating in ascending order to permit repetitions."
        },
        "connect": {
          "label": "Checking the tenth term",
          "task": "Bound the seventh term by its Fibonacci maximum, then use the ninth-term constraint to bound the eighth term from below."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Use a shorter sequence with fixed fifth term 4. Enumerate it directly and check that your counting method gives the same number."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-bmt-algebra-9": {
    "practiceCard": "half-angle",
    "insight": "The two initial angles differ by a factor of two, and both recurrences halve the angle. The product is a tangent double-angle quotient.",
    "check": "Use the pair of indices 1 and n. Their separation approaches the proposed M from below.",
    "diagnostic": {
      "question": "Which part of bounding the separation between two products needs practice?",
      "choices": {
        "concept": {
          "label": "Recognizing the half-angle recurrences",
          "task": "Rewrite the first radical as a cosecant and the second as a secant using acute starting angles.",
          "card": "half-angle"
        },
        "starting": {
          "label": "Choosing the two starting angles",
          "task": "Find acute u and v with cot u=√3 and tan v=√3. Track the ratio v/u after both are halved."
        },
        "recognition": {
          "label": "Simplifying the product",
          "task": "Use the double-angle formula to divide tan(2x) by tan x before trying to take a limit.",
          "card": "double-angle"
        },
        "carelessness": {
          "label": "Starting the range at index zero",
          "task": "Compute a₁ and b₁ from the initial terms. Identify the first index the pairwise inequality allows."
        },
        "timing": {
          "label": "Expanding nested radicals term by term",
          "task": "Find xₙ explicitly from x₀=π/6 and repeated halving. Express the entire product in terms of that single angle."
        },
        "connect": {
          "label": "Handling a strict upper bound",
          "task": "Show every finite product exceeds 2, then explain how a pair containing the first product rules out every smaller bound."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check whether your method proves all three facts: the largest allowed product, the lower limit, and whether a finite term reaches it."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-smt-geometry-3": {
    "practiceCard": "power-of-a-point",
    "insight": "The incircle touches both side midpoints. One gives a tangent of known length from A and the other is the far endpoint of the secant.",
    "check": "AP·AM must equal 1/4. Because AM exceeds one, AP must be less than 1/4.",
    "diagnostic": {
      "question": "Which length or circle relation in the hexagon needs another attempt?",
      "choices": {
        "concept": {
          "label": "Using the tangent–secant identity",
          "task": "Draw the tangent from A along AB. Label its contact N and write the product of the two secant distances from A.",
          "card": "power-of-a-point"
        },
        "starting": {
          "label": "Locating the contact points",
          "task": "Join the hexagon center to the midpoints of AB and BC. Use symmetry to explain why each of these radii is perpendicular to its side."
        },
        "recognition": {
          "label": "Choosing the included angle in triangle ABM",
          "task": "Draw the rays BA and BM. Identify their angle before substituting into the cosine rule.",
          "card": "law-of-cosines"
        },
        "carelessness": {
          "label": "Multiplying AP by PM",
          "task": "Trace the secant starting at A and label the two distances measured from A. Which is the full secant length?"
        },
        "timing": {
          "label": "Introducing coordinates for the entire hexagon",
          "task": "Work in triangle ABM alone. Compute AM using just AB, BM and the included angle."
        },
        "connect": {
          "label": "Converting the power product to AP",
          "task": "Divide the square of the half-side by AM and check that the result is less than one quarter."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Use your computed distances to verify AP·AM=1/4 independently."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2023-pumac-division-a-number-theory-4": {
    "practiceCard": "casework-method",
    "insight": "Each original entry occurs in exactly five of the six prime sums. Fixing the largest prime bounds their total from above and the original total from below.",
    "check": "For the proposed witness subtract every entry from 74, then add the six differences. Their sum must be 370.",
    "diagnostic": {
      "question": "Which part of proving the least prime-complement total needs practice?",
      "choices": {
        "concept": {
          "label": "Finding the double count",
          "task": "Write the six sums as S−aᵢ and add. Count how many times one original entry contributes."
        },
        "starting": {
          "label": "Obtaining a lower bound for S",
          "task": "Explain why each five-entry sum is an odd prime, then use differences of these sums to find the parity of all six entries.",
          "card": "only-even-prime"
        },
        "recognition": {
          "label": "Bounding six distinct primes at once",
          "task": "Fix the largest prime p. Which five other primes maximize the sum, and why does anything smaller only strengthen the exclusion?",
          "card": "casework-method"
        },
        "carelessness": {
          "label": "Allowing the largest prime to equal S",
          "task": "The largest omitted-entry sum leaves out the smallest positive integer. Use this to write the correct lower bound on S in terms of p."
        },
        "timing": {
          "label": "Enumerating sets of six original integers",
          "task": "Make one row per possible largest prime instead. Keep a running sum of its six-prime window as you move to the next row."
        },
        "connect": {
          "label": "Turning a candidate total into an example",
          "task": "At S=74 try the six largest primes below 74. Their sum exceeds 370 by 14. Replace one prime by a smaller prime to make the sum 370, then take complements."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Show separately that your six entries work and that every smaller total fails. Try the last possible smaller even total as a test of your exclusion argument."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-bmt-algebra-8": {
    "practiceCard": "subtract-and-factor",
    "insight": "Sort only to identify equal entries. The weight on the exceptional entry still depends on its position in the original objective.",
    "check": "At α=128 take (w,x,y,z)=(28,4,4,4). Check both a pairing sum and the weighted objective.",
    "diagnostic": {
      "question": "Which part of minimizing the weighted sum needs practice?",
      "choices": {
        "concept": {
          "label": "Extracting equality from the pairing equations",
          "task": "Order a≤b≤c≤d and factor the difference (ab+cd)−(ad+bc).",
          "card": "subtract-and-factor"
        },
        "starting": {
          "label": "Sorting without losing the original weights",
          "task": "After sorting the entries, label the weight of the exceptional one j. List its four possible values."
        },
        "recognition": {
          "label": "Seeing why three entries must coincide",
          "task": "If the smallest equals the third smallest, identify the entries squeezed between them. Repeat for the second smallest and the largest."
        },
        "carelessness": {
          "label": "Eliminating the exceptional entry",
          "task": "With three entries t and one entry s, isolate s from t(t+s)=α and substitute into (10−j)t+js."
        },
        "timing": {
          "label": "Minimizing four expressions separately",
          "task": "Apply AM–GM once with j symbolic. Tabulate j(10−2j) for the four weights.",
          "card": "am-gm"
        },
        "connect": {
          "label": "Checking that the lower bound is attained",
          "task": "Try weight one for the exceptional entry. Set the two AM–GM terms equal and verify that the resulting s is positive."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Evaluate your bound at (7t,t,t,t). Explain whether your equality conditions allow that arrangement."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-smt-algebra-4": {
    "practiceCard": "telescoping",
    "insight": "Pair the first and third denominator factors. Moving that pair one position gives the complementary denominator needed for a telescoping difference.",
    "check": "The final negative term starts at 49, one position beyond the last summand.",
    "diagnostic": {
      "question": "Which step in collapsing the 48-term sum needs practice?",
      "choices": {
        "concept": {
          "label": "Deciding what telescoping would cancel",
          "task": "Write (u₁−u₂)+(u₂−u₃)+(u₃−u₄) and identify which two terms survive.",
          "card": "telescoping"
        },
        "starting": {
          "label": "Choosing the two denominator pairs",
          "task": "Use k(k+2) as the first denominator. Shift it by one and check that their product contains all four factors.",
          "card": "partial-fractions"
        },
        "recognition": {
          "label": "Matching the odd numerator",
          "task": "Subtract the two fractions symbolically and expand just the numerator. Compare it with 5, 7, … at k=1, 2."
        },
        "carelessness": {
          "label": "Stopping the cancellation one index too early",
          "task": "Write the last summand as u₄₈−u₄₉ and evaluate the denominator of u₄₉."
        },
        "timing": {
          "label": "Adding the fractions in order",
          "task": "Retry with only the first two terms. Find the matching piece that appears with opposite signs."
        },
        "connect": {
          "label": "Combining the surviving endpoint values",
          "task": "Use 49·51 as the common denominator for 1/3 and 1/(49·51). How many units of that denominator equal one third?"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Test your partial-sum expression on one term, then subtract consecutive partial sums to recover the printed summand."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2023-pumac-division-a-algebra-6": {
    "practiceCard": "geometric-series",
    "insight": "Subtracting one from each coefficient leaves the product pattern of two equal finite geometric sums, shifted one place.",
    "check": "Use n=2 to check the powers and signs. The coefficients are 1, 1+k, 1, and the root condition gives k=7/3.",
    "diagnostic": {
      "question": "Which step in recovering the allowed mountain slopes needs practice?",
      "choices": {
        "concept": {
          "label": "Summing the polynomial at −3",
          "task": "Evaluate a finite geometric sum at −3. Keep the sign of the last power when you write the numerator.",
          "card": "geometric-series"
        },
        "starting": {
          "label": "Finding what to subtract from each coefficient",
          "task": "Write the five coefficients for n=3, subtract 1 from each, and divide the remainders by k."
        },
        "recognition": {
          "label": "Recognizing the triangular coefficients",
          "task": "Expand (1+x+x²)². Compare its coefficients with the nonzero part left after subtracting the baseline for n=4."
        },
        "carelessness": {
          "label": "Losing a shift or a minus sign",
          "task": "Divide p(x) by x, locate the first coefficient containing k, and check the resulting formula against n=2."
        },
        "timing": {
          "label": "Testing more and more exponents",
          "task": "Use t=(−3)^(n−1) and write each cutoff as a quadratic inequality. Bound each quadratic below in terms of |t|."
        },
        "connect": {
          "label": "Showing that the two small exponents qualify",
          "task": "Substitute t=−3 and t=9 in the formula for k, then compare each result with both cutoffs."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Use your expression to compute the step sizes for n=2 and n=3, then give a bound covering every n≥4."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-bmt-algebra-7": {
    "practiceCard": "normalization",
    "insight": "Dividing each entry by the geometric mean gives product one. The expanded product of their three differences from one then vanishes.",
    "check": "Try the count for ratio 3/2. The increasing triples are (4,6,9) and (8,12,18).",
    "diagnostic": {
      "question": "Which part of the geometric-progression count needs another attempt?",
      "choices": {
        "concept": {
          "label": "Choosing a scale for B, M and T",
          "task": "Divide all three by their geometric mean and rewrite both the product and the given equality.",
          "card": "normalization"
        },
        "starting": {
          "label": "Finding a factor that must vanish",
          "task": "Expand (1−x)(1−y)(1−z). Cancel terms using the two normalized identities.",
          "card": "useful-factorizations"
        },
        "recognition": {
          "label": "Recognizing a geometric progression",
          "task": "If the middle-sized entry equals the geometric mean, cube it and divide by that entry. Recover the relation between the endpoints."
        },
        "carelessness": {
          "label": "Counting the equal entries six times",
          "task": "Separate the 23 constant triples before assigning permutations to the remaining triples."
        },
        "timing": {
          "label": "Listing all ordered triples by hand",
          "task": "Make three rows indexed by the numerator of the reduced ratio. For each row count its allowed denominators and scales.",
          "card": "organized-listing"
        },
        "connect": {
          "label": "Justifying the integer parametrization",
          "task": "For ratio n/m in lowest terms, explain why the integrality of the third entry forces the first entry to be divisible by m²."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Use your condition to generate every increasing triple with largest entry at most 9, then check each in the original equation."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2023-bmt-algebra-8": {
    "practiceCard": "vietas-general",
    "insight": "Vieta turns the parameter into a scale-invariant quotient. With unit hypotenuse, the sum of the legs determines their product.",
    "check": "Check the endpoint using two legs of length 1/√2. Equal legs give a repeated positive root, which the problem allows.",
    "diagnostic": {
      "question": "Which step in minimizing the cubic’s parameter over right triangles needs practice?",
      "choices": {
        "concept": {
          "label": "Reading t from the cubic coefficients",
          "task": "Write the root sum, sum of pair products, and root product. Eliminate a and b to express t in the three sides.",
          "card": "vietas-general"
        },
        "starting": {
          "label": "Deciding whether the hypotenuse can be set to one",
          "task": "Scale each side by the same positive factor. Track the total degree in the numerator and denominator of t.",
          "card": "normalization"
        },
        "recognition": {
          "label": "Replacing the leg product by a single variable",
          "task": "Let u be the sum of the two normalized legs. Square u and substitute the Pythagorean relation to recover xy."
        },
        "carelessness": {
          "label": "Using a leg sum outside the feasible interval",
          "task": "Use positivity to show u>1 and the square of the leg difference to find its sharp upper bound. Identify the equality case."
        },
        "timing": {
          "label": "Expanding a trigonometric parametrization",
          "task": "Retry using just x+y and xy. Replace the product before expanding the entire expression for t."
        },
        "connect": {
          "label": "Proving equal legs really minimize t",
          "task": "Compare u+3+2/(u−1) at two feasible values u<v. Which changes more, the linear term or the reciprocal term?"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Evaluate your bound on an isosceles right triangle, then explain why no unequal pair of legs can do better."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2023-smt-geometry-4": {
    "practiceCard": "tangent-circles",
    "insight": "Using BC as the horizontal axis gives both center-distance equations the same unknown horizontal offset.",
    "check": "The target and the small circle both touch BC from below. Their center heights are −r and −1/4, even when their centers lie on opposite sides of the vertical axis.",
    "diagnostic": {
      "question": "Where did you lose track of the three tangencies in the equilateral-triangle diagram?",
      "choices": {
        "concept": {
          "label": "Deciding whether the center distance is a sum or a difference",
          "task": "Draw one pair of internally tangent circles and one externally tangent pair. Label the center distances and match each drawing to this problem.",
          "card": "tangent-circles"
        },
        "starting": {
          "label": "Locating the known centers relative to BC",
          "task": "Mark the centroid on the altitude of the equilateral triangle. Use its 2:1 division to find OM, then locate the midpoint of MD."
        },
        "recognition": {
          "label": "Translating tangency to BC into a coordinate",
          "task": "Take BC as height zero with A above it. Write the signed height of a center that is distance r below the line."
        },
        "carelessness": {
          "label": "Mixing up a vertical gap with the full center distance",
          "task": "For each pair of centers write horizontal and vertical differences first. Square and add them before inserting the tangency distance.",
          "card": "pythagorean-theorem"
        },
        "timing": {
          "label": "Trying to locate the point of contact on each circle",
          "task": "Retry using just the three centers. Eliminate the squared horizontal offset before computing its value."
        },
        "connect": {
          "label": "Recognizing that reflected circles have the same radius",
          "task": "After solving the pair of equations, list both signs of the horizontal coordinate and identify the shared radius."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check your proposed radius separately against the large and small circles by computing both center distances."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-bmt-geometry-6": {
    "practiceCard": "same-base-area-ratio",
    "insight": "Read the two ratios at G from equal heights. The lines DF and EF then locate the big triangle by their intercepts.",
    "check": "Check which end of DE receives weight 4/7. Because DG is the longer part, G lies closer to E.",
    "diagnostic": {
      "question": "Where did the three small triangle areas stop helping you recover the area of ABC?",
      "choices": {
        "concept": {
          "label": "Finding which pair of areas measures DG:GE",
          "task": "Draw a perpendicular from C to DE. Pair the two triangles that use it and label their bases in the same order as their areas.",
          "card": "same-base-area-ratio"
        },
        "starting": {
          "label": "Choosing coordinates when CD and CE are not perpendicular",
          "task": "Put a unit mark at D on the first axis and at E on the second. Explain why this preserves displacement ratios along lines.",
          "card": "affine-transformations"
        },
        "recognition": {
          "label": "Recovering F from G on the same ray",
          "task": "Use E as the common vertex of triangles CEG and FEG. Express CF as a multiple of CG."
        },
        "carelessness": {
          "label": "Interchanging the two intercepts",
          "task": "Write A=DF intersect CE and B=EF intersect CD. Write down which coordinate vanishes at each point before solving."
        },
        "timing": {
          "label": "Computing angles or lengths before using the given areas",
          "task": "Retry by deriving the two segment ratios at G first. Keep every calculation after that on a straight line."
        },
        "connect": {
          "label": "Scaling the small area back to the full triangle",
          "task": "Hold the C angle fixed. Compare the bases CD and CB, then the altitudes from E and A, and multiply both scale factors."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "In your diagram, mark the values of CA/CE and CB/CD predicted by your construction. Check that they recover all three given areas."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2023-pumac-division-a-combinatorics-5": {
    "practiceCard": "strong-induction",
    "insight": "Track the current mover after a removal. That player now occupies the last position in the smaller circle.",
    "check": "Test a circle of six and then one of seven. In the second case a first removal would put the mover in the last position of the six-player game.",
    "diagnostic": {
      "question": "Which part of proving when the circle stops changing was hardest?",
      "choices": {
        "concept": {
          "label": "Distinguishing a stable circle from one safe turn",
          "task": "Write the stopping rule in terms of a complete round. Check the decisions of every mover in a three-player circle.",
          "card": "backward-induction"
        },
        "starting": {
          "label": "Finding a pattern in small circles",
          "task": "Label the seats in circles of sizes one through seven. Record which labels leave and mark each starting size at which everyone passes."
        },
        "recognition": {
          "label": "Seeing why a mover accepts the smaller game",
          "task": "After the first removal, relabel from the next mover. Locate the original mover in that order and apply the smaller-game prediction.",
          "card": "strong-induction"
        },
        "carelessness": {
          "label": "Losing the mover when the labels wrap around",
          "task": "For six players and for seven, list the seats following a first removal. Mark the original mover’s new position and its fate."
        },
        "timing": {
          "label": "Simulating the entire circle of 2023",
          "task": "Retry from a stable size b. Describe the whole interval from b+1 through 2b by one list of even positions."
        },
        "connect": {
          "label": "Proving that the next stable size is exactly 2b+1",
          "task": "Explain first why each intermediate size reaches b, then why a first removal at 2b+1 would remove the original mover later."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Use your rule to predict the behavior from 14 and 15 players. Show which assumption guarantees the first mover’s survival in each case."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-smt-algebra-5": {
    "practiceCard": "digit-count",
    "insight": "Pair the terms with the same exponent. Their product is a power of ten, so the fractional parts of their logarithms complement each other.",
    "check": "At exponent one, the pair 2 and 4 contributes two digits. Check that your formula gives two before summing it.",
    "diagnostic": {
      "question": "Which step in counting the two decimal strings together needs another look?",
      "choices": {
        "concept": {
          "label": "Converting a magnitude into its decimal digit count",
          "task": "Write the bounding powers of ten for a three-digit integer. Translate the bounds into a floor formula for its digit count.",
          "card": "digit-count"
        },
        "starting": {
          "label": "Seeing how to use Ashley’s known total",
          "task": "Multiply the two unfloored terms with the same exponent. Take the base-ten logarithm of that product.",
          "card": "log-rules"
        },
        "recognition": {
          "label": "Deciding what flooring the first power changes",
          "task": "Check which integer boundaries can change a digit count. Can flooring a positive number cross any of those boundaries?"
        },
        "carelessness": {
          "label": "Dropping one of the two added digits",
          "task": "At exponents one and two, write both floor-log values and both digit lengths. Compare the two sums term by term."
        },
        "timing": {
          "label": "Estimating a thousand separate powers",
          "task": "On an untimed retry, compute only the total for one pair in terms of k, then sum that expression."
        },
        "connect": {
          "label": "Justifying the correction when the logarithms sum to an integer",
          "task": "Check why neither logarithm is integral. Work out all possible integer sums of their two fractional parts."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Bound one power between successive powers of ten. Divide their product by those bounds to locate the other power and recover the paired digit count."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-bmt-algebra-5": {
    "practiceCard": "conjugate-root-theorems",
    "insight": "Choose the real root first. Because the other roots are conjugates and all three sum to zero, the real part of the nonreal roots is then fixed.",
    "check": "Check the endpoint Z=3c separately. The vertical line for one candidate is tangent there, so that candidate does not yield distinct nonreal roots.",
    "diagnostic": {
      "question": "Which step in deciding how many cubics fit the root circle needs practice?",
      "choices": {
        "concept": {
          "label": "Identifying the possible real and nonreal roots",
          "task": "Draw the real axis through the center of the circle and mark its intersections. Use conjugation to account for the third root.",
          "card": "conjugate-root-theorems"
        },
        "starting": {
          "label": "Using the missing quadratic term",
          "task": "Write the roots as t, u+iv and u−iv. Apply the zero root sum to solve for u in terms of t.",
          "card": "vietas-general"
        },
        "recognition": {
          "label": "Testing whether a nonreal pair actually exists",
          "task": "Draw the vertical line at u. Compare its horizontal distance from c with Z and state when it has two distinct intersections."
        },
        "carelessness": {
          "label": "Counting a repeated root at a tangent line",
          "task": "At Z=3c try the real root c+Z. Where does the corresponding vertical line touch the circle, and what happens to the imaginary parts?"
        },
        "timing": {
          "label": "Expanding the cubic before fixing the geometry",
          "task": "On an untimed retry, leave a and b unspecified. Test each of the two possible values of t using only the zero root sum and the circle."
        },
        "connect": {
          "label": "Converting the two inequalities into exactly one cubic",
          "task": "Mark the thresholds c and 3c on a number line. For each interval and endpoint count how many real-root choices succeed."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Given any proposed coefficients, identify the unique real root and reconstruct the two remaining roots from their real part. Check that different accepted real roots give different cubics."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2023-pumac-division-a-algebra-5": {
    "practiceCard": "roots-of-unity-filter",
    "insight": "The ten factors cannot produce a nonzero exponent divisible by eleven. Summing over the roots therefore isolates exactly one coefficient.",
    "check": "Keep the k=0 term in the outer sum and the j=5 term in the constant coefficient. Each surviving constant appears eleven times.",
    "diagnostic": {
      "question": "Which step in evaluating the cosine sum modulo 100 needs practice?",
      "choices": {
        "concept": {
          "label": "Replacing the cosine with a pair of powers",
          "task": "Take z=e^(2πi/11) and write 2 cos(2πk/11) using zᵏ and its reciprocal."
        },
        "starting": {
          "label": "Seeing which powers survive the outer sum",
          "task": "Sum zᵏʳ over k=0,…,10 using a geometric series. Compare r=0, r=1 and r=11.",
          "card": "roots-of-unity-filter"
        },
        "recognition": {
          "label": "Finding the possible exponents before filtering",
          "task": "Choose ten factors from 3, t and t⁻¹. Determine the full range of resulting exponents, then find every multiple of eleven in that range."
        },
        "carelessness": {
          "label": "Counting the constant term with the wrong multiplicity",
          "task": "For j=2, choose the two positions of t and then the two positions of t⁻¹ from those left. Include the six remaining factors of three.",
          "card": "multinomial-theorem"
        },
        "timing": {
          "label": "Expanding all eleven powers separately",
          "task": "On an untimed retry, expand just a generic Laurent polynomial. Discard every term whose exponent cannot survive the root sum before doing numerical arithmetic."
        },
        "connect": {
          "label": "Recovering the outer factor and handling the floor",
          "task": "If the constant coefficient of the Laurent polynomial were C, sum C over the eleven inputs. Explain why the result needs no approximation."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Test your method on the second power of the same base. The constant coefficient is 11; check what the sum over all eleven roots gives."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-smt-discrete-5": {
    "practiceCard": "floor-basics",
    "insight": "Sorted order minimizes every prefix separately. Another ordering can tie only when each prefix product stays in the same hundred as its sorted counterpart.",
    "check": "For each m in {4,5,6}, exclude m and 1 from the choices for j. Then verify that a zero fourth floor forces the first three floors to be zero too.",
    "diagnostic": {
      "question": "Which step in counting the minimum-spillage permutations needs practice?",
      "choices": {
        "concept": {
          "label": "Proving sorted order achieves the minimum",
          "task": "Choose any k distinct numbers from 1 through 10. Compare their product to the product of the smallest k, then apply the floor."
        },
        "starting": {
          "label": "Deciding which prefix sets are forced",
          "task": "Find the smallest possible product of six entries other than {1,…,6}. Compare its floor after division by 100 with that of 720.",
          "card": "floor-basics"
        },
        "recognition": {
          "label": "Turning fixed prefix sets into fixed positions",
          "task": "Once the first six, seven, eight and nine entries are known as sets, take successive set differences to identify the forced entries."
        },
        "carelessness": {
          "label": "Using the wrong endpoints for the fifth floor",
          "task": "Write exactly when floor(720/(100m)) equals one. Test each allowable integer m from 1 to 6.",
          "card": "floor-basics"
        },
        "timing": {
          "label": "Enumerating all ten positions",
          "task": "On an untimed retry, work backward from the fixed product of the first six entries. Express prefixes five and four by division."
        },
        "connect": {
          "label": "Counting the four remaining positions",
          "task": "After fixing the fifth and sixth entries, explain why all permutations of the remaining four satisfy the earlier floors. Count their orders.",
          "card": "permutations-combinations"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check a proposed minimizing permutation against the sorted prefix floors one index at a time. Explain why a larger floor at one index cannot be offset elsewhere."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2023-bmt-geometry-7": {
    "practiceCard": "tangent-lines-from-point",
    "insight": "Equal tangent lengths from a vertex turn the three base edges into three pair-sum equations. This puts the contact on each longer edge one unit from the base.",
    "check": "Keep the two lengths on the lateral edge distinct: the piece next to the base is 1 and the piece next to the apex is 3.",
    "diagnostic": {
      "question": "Which step in locating the edge-tangent sphere needs practice?",
      "choices": {
        "concept": {
          "label": "Using equal tangent segments for a sphere",
          "task": "Join the center to two contact points on edges through the same vertex. Compare the resulting right triangles to explain why the tangent lengths match.",
          "card": "tangent-lines-from-point"
        },
        "starting": {
          "label": "Deciding which length belongs to the equilateral face",
          "task": "Assume the equilateral face has side 4. Write the three lengths of a face containing one of its edges and test the strict triangle inequality."
        },
        "recognition": {
          "label": "Locating the center on the pyramid’s axis",
          "task": "Solve the three pair-sum equations for the base tangent lengths. Where can a point equidistant from the resulting three midpoints lie?",
          "card": "cross-section-method"
        },
        "carelessness": {
          "label": "Using the full lateral edge as a tangent from the apex",
          "task": "Mark the contact on a length-4 edge. Transfer the tangent length from the same base vertex, then subtract to find the length next to the apex."
        },
        "timing": {
          "label": "Introducing all four face planes or a general sphere equation",
          "task": "On an untimed retry, first draw only the plane through the apex, base center and a base vertex. Locate the sphere center and one lateral contact in this plane.",
          "card": "cross-section-method"
        },
        "connect": {
          "label": "Extracting the needed angle from the altitude triangle",
          "task": "Use the equilateral circumradius and lateral edge to find PG. For the angle at P, express its tangent as AG divided by PG.",
          "card": "pythagorean-theorem"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that your center is equidistant from the three base midpoints and that perpendicular projection onto a lateral edge lands three units from the apex."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2022-pumac-division-a-number-theory-6": {
    "practiceCard": "name-the-floor",
    "insight": "The integer n grows every step. A missing output is created exactly when the rounded root also grows at that step.",
    "check": "The first term is 2 in each sequence. Count the omitted value 1 just once when forming the union of the three gap lists.",
    "diagnostic": {
      "question": "Which step in finding the common terms of the three rounded-root sequences needs practice?",
      "choices": {
        "concept": {
          "label": "Deciding which outputs can be skipped",
          "task": "Write aₙ₊₁−aₙ in terms of two consecutive rounded roots. What happens to the output when the rounded root stays the same or increases by one?"
        },
        "starting": {
          "label": "Locating the first n with rounded root k",
          "task": "Set n¹⁄ℓ + 1/2 ≥ k and solve for the least integer n. Test the threshold when ℓ=3 and k=2.",
          "card": "name-the-floor"
        },
        "recognition": {
          "label": "Turning the jump index into the missing value",
          "task": "At the jump to k, write aₙ₋₁ and aₙ using k−1 and k respectively. Identify the integer strictly between these two outputs."
        },
        "carelessness": {
          "label": "Counting the initial omission several times",
          "task": "Write the three omission lists side by side and circle every repeated value. Decide how often it enters the sum removed from 5050.",
          "card": "complementary-counting"
        },
        "timing": {
          "label": "Generating a hundred terms of each sequence",
          "task": "On an untimed retry, list just the successive half-integer thresholds for the cube and fourth roots. Stop when the skipped output first exceeds 100."
        },
        "connect": {
          "label": "Simplifying the square-root omission formula",
          "task": "Expand (k−1/2)², apply the floor, then add k. Identify the last missing square in the given interval.",
          "card": "name-the-floor"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "For each candidate integer m, invert the condition m=n+rounded root. Test your rule near 5, 18 and 42, where different root sequences have gaps."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2023-smt-discrete-6": {
    "practiceCard": "wilsons-theorem",
    "insight": "Recognize collisions before forming the product. Inputs n and 102−n give the same value, and 51 is its own partner.",
    "check": "Exclude the zero output, keep the fixed point 51 once, and check the odd number of minus signs in the factorial pairing.",
    "diagnostic": {
      "question": "Which step in multiplying the distinct square-ish residues needs practice?",
      "choices": {
        "concept": {
          "label": "Determining exactly when two inputs collide",
          "task": "Subtract m(m+1) from n(n+1) and factor. Which property of 103 forces one of the two factors to vanish modulo 103?",
          "card": "modular-basics"
        },
        "starting": {
          "label": "Selecting one input per nonzero output",
          "task": "Write the input pairs beginning with (0,102), (1,101) and (2,100). Continue the pattern to the middle and identify the first and last representatives to keep."
        },
        "recognition": {
          "label": "Recognizing the half-factorial in the product",
          "task": "Write the two products of n and n+1 separately for n=1,…,51. Express the second in terms of 51!."
        },
        "carelessness": {
          "label": "Discarding the central residue or including zero",
          "task": "Solve n=102−n modulo 103 and check whether its output is zero. Separately solve n(n+1)=0."
        },
        "timing": {
          "label": "Trying to compute all the residues one by one",
          "task": "On an untimed retry, pair k with 103−k in the full factorial. Find the exact sign and compare with Wilson’s theorem.",
          "card": "wilsons-theorem"
        },
        "connect": {
          "label": "Keeping the minus signs straight in Wilson’s theorem",
          "task": "Write 102! as 51 pairs k(103−k). Reduce each to −k² and count the signs before substituting 102! ≡ −1.",
          "card": "wilsons-theorem"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "If you completed the square, identify the excluded square and a representative for each remaining shifted residue. Check your product contains 51 factors."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2023-bmt-discrete-math-7": {
    "practiceCard": "total-expectation",
    "insight": "For opposite sides the difference between the pieces has the same distribution as the length of a random interval. A third point measures its mean length.",
    "check": "Both conditional answers must describe the larger area minus the smaller. Weight adjacent and opposite sides in the ratio two to one.",
    "diagnostic": {
      "question": "Which step in finding the expected extra cookie needs practice?",
      "choices": {
        "concept": {
          "label": "Deciding how often each kind of cut occurs",
          "task": "Fix the first side and list the three eligible second sides. Group them by whether the two sides share a corner.",
          "card": "total-expectation"
        },
        "starting": {
          "label": "Finding the smaller piece for adjacent sides",
          "task": "Mark the two distances from the common corner. Write the triangle’s area and use the unit total to express the difference of the pieces."
        },
        "recognition": {
          "label": "Turning the opposite-side area into a simple spacing",
          "task": "For heights U and V measured from the same base, find the trapezoid area. Rewrite the absolute difference between the pieces as the distance between U and 1−V.",
          "card": "geometric-probability"
        },
        "carelessness": {
          "label": "Dropping the absolute value for opposite sides",
          "task": "Try endpoints with both heights near zero, then both near one. Identify which piece is larger in each drawing."
        },
        "timing": {
          "label": "Integrating over both halves of the unit square",
          "task": "On an untimed retry, draw a third uniform point on the interval. Conditional on the first two points, what is its probability of landing between them?"
        },
        "connect": {
          "label": "Finding the mean distance between two random points",
          "task": "List the six orders of three labeled uniform points. In how many is the third point between the first two?",
          "card": "symmetry-probability"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "If you integrated the opposite-side case, check that the two triangles separated by U+V=1 contribute equally. Then weight that conditional mean by its side-choice probability."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2022-pumac-division-a-geometry-5": {
    "practiceCard": "right-triangle-altitude",
    "insight": "At each vertex the same right triangle gives the chord distance. Only the tangent length changes.",
    "check": "Use 10, 5 and 3 for tangent lengths. Every distance to a chord must be smaller than the exradius.",
    "diagnostic": {
      "question": "Which step in measuring the three excircle chords needs practice?",
      "choices": {
        "concept": {
          "label": "Getting the exradius from the original triangle",
          "task": "Compute the semiperimeter and area from the three sides. Divide the area by s−BC for the A-excircle.",
          "card": "herons-formula"
        },
        "starting": {
          "label": "Locating the three pairs of equal tangents",
          "task": "Extend AB past B and AC past C on a sketch. Mark the equal tangent lengths from each vertex, then split BC into BX and XC.",
          "card": "incircle-excircle-touch"
        },
        "recognition": {
          "label": "Recognizing the projection inside the right triangle",
          "task": "For one vertex V draw OT and VT, then the perpendicular from T to OV. Use the leg-projection identity to relate OH, OV and the radius.",
          "card": "right-triangle-altitude"
        },
        "carelessness": {
          "label": "Using a chord’s half-length as its distance to O",
          "task": "At the chord midpoint H mark OH and HT on different legs. Identify which segment the problem calls h."
        },
        "timing": {
          "label": "Computing three unrelated chord lengths",
          "task": "On an untimed retry, derive one expression in r and the tangent length t. Substitute the three values only after squaring that expression."
        },
        "connect": {
          "label": "Choosing sine or cosine for an exterior angle",
          "task": "Trace the tangent rays from B and compare their angle with the interior angle ABC. Repeat at A and halve the central angles.",
          "card": "half-angle"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check your formula on one contact chord using both its tangent length and its central half-angle. Confirm that the two squared distances agree."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2023-smt-algebra-5": {
    "practiceCard": "casework-method",
    "insight": "The minimizer moves only along y ≥ 0. The sign of its slope determines which x-values can contribute a finite maximum.",
    "check": "For each of the two coefficient choices, sketch the allowed half-line and verify that its endpoint maximizes αx.",
    "diagnostic": {
      "question": "Which step in reducing the nested optimization needs practice?",
      "choices": {
        "concept": {
          "label": "Reading the slope of the payoff as y varies",
          "task": "Hold x fixed and collect every term containing y. Sketch the payoff for a positive, zero and negative slope.",
          "card": "casework-method"
        },
        "starting": {
          "label": "Solving the inner optimization first",
          "task": "At a fixed x compare the payoff at y=0 with its behavior as y increases. State which x-values can yield a finite inner minimum."
        },
        "recognition": {
          "label": "Deciding when the remaining linear maximum is finite",
          "task": "Draw the allowed half-line once for γ positive and once for γ negative. Which sign of α makes αx decrease as you move away from the endpoint?"
        },
        "carelessness": {
          "label": "Reversing the inequality for a negative γ",
          "task": "Set β=3 and γ=−2. Solve 3−2x≥0 and check x=0 and x=2 against the original inequality."
        },
        "timing": {
          "label": "Checking every possible coefficient triple separately",
          "task": "On an untimed retry, first relate the signs of α and γ. Use positivity to determine β before inserting either numerical value."
        },
        "connect": {
          "label": "Evaluating the endpoint for both sign choices",
          "task": "Write x=−β/γ and form αx. Substitute (α,γ)=(−2,3) and (3,−2) separately, then add the two maximum values."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Test whether your method gives the minimizer an arbitrarily large y when the slope is negative. Check what happens when that slope is exactly zero."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2023-bmt-algebra-7": {
    "practiceCard": "conjugate-root-theorems",
    "insight": "The two factors share a leading coefficient. In the real case conjugation also dictates exactly which roots the second factor receives.",
    "check": "Distinguish all complex-coefficient pairs, the real subset, and the pairs Danielle actually adds.",
    "diagnostic": {
      "question": "Which step in counting the real and complex polynomial pairs needs practice?",
      "choices": {
        "concept": {
          "label": "Factoring a sum of two polynomial squares",
          "task": "Multiply (a+ib)(a−ib). Solve the two linear equations for a and b to see how ordered factors recover the original pair."
        },
        "starting": {
          "label": "Using the strict degree condition",
          "task": "Write the leading term of a. Show why both complex factors share it and how their product fixes its coefficient and degree."
        },
        "recognition": {
          "label": "Choosing roots when the coefficients must be real",
          "task": "Take one conjugate pair of roots. If U receives the first root, which factor must receive its conjugate? Explain why taking both would repeat a root in UV.",
          "card": "conjugate-root-theorems"
        },
        "carelessness": {
          "label": "Losing the sign or counting a complementary choice twice",
          "task": "After choosing five roots for U, write out both possible common leading coefficients. Swapping U and V generally changes b, so track which factor you chose first.",
          "card": "permutations-combinations"
        },
        "timing": {
          "label": "Trying to solve for all polynomial coefficients",
          "task": "On an untimed retry, count only the roots of a+ib. Determine the other factor from its complement before recovering a and b."
        },
        "connect": {
          "label": "Distinguishing the added pairs from all pairs",
          "task": "Draw a box for the 504 total pairs and a smaller box for the 64 real ones. Which region is D, and which subtraction is still required?"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Apply your counting rule to x²+1 with deg a greater than deg b. List the allowed real pairs explicitly to check both the signs and the ordering."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2022-pumac-division-a-combinatorics-5": {
    "practiceCard": "folded-paper",
    "insight": "Count pairs when they first meet. Reversing a stack preserves the distances within it, so a fold contributes only the pairs newly joined across its crease.",
    "check": "Run two folds on a 2-by-2 sheet. The increments are 2 and 1, giving the three adjacent distances in the final stack.",
    "diagnostic": {
      "question": "Which part of tracking distances through the ten folds needs practice?",
      "choices": {
        "concept": {
          "label": "Seeing which old distances survive a fold",
          "task": "Label the layers of a three-cell stack A, B, C. Reverse their order and list the two unordered neighboring pairs before and after."
        },
        "starting": {
          "label": "Identifying the one new pair at an overlap",
          "task": "Place one pile face down onto another. Mark which old faces touch and trace the corresponding cells back to the same top layer.",
          "card": "folded-paper"
        },
        "recognition": {
          "label": "Finding the separations across one row",
          "task": "Fold a strip eight cells wide in half. Pair the four centers on opposite sides of the crease and list their four distances.",
          "card": "folded-paper"
        },
        "carelessness": {
          "label": "Using the wrong width after rotating the sheet",
          "task": "Start with an 8-by-8 square, fold vertically and rotate. Label the width and height immediately before each of the first two folds."
        },
        "timing": {
          "label": "Trying to follow all 1024 layer labels",
          "task": "On an untimed retry, keep a running total across every stack. Draw only the new contacts for one fold and describe what happens to the old ones."
        },
        "connect": {
          "label": "Summing the contributions from five pairs of folds",
          "task": "List the five starting side lengths. Cube each and identify the common ratio between successive paired-fold contributions.",
          "card": "geometric-series"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Compare folding left versus right on a 4-by-4 sheet. Check that each choice contributes the same set of distances in each row, even when the final layer orders differ."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2023-smt-geometry-5": {
    "practiceCard": "area-by-pieces",
    "insight": "Extend each segment through the midpoint of a cut to the original vertex. The three pentagons then sit inside equal triangles with two half-cuts removed from each.",
    "check": "The three recovered squares must add to 72 and each must be less than 36, since each cut has side less than six.",
    "diagnostic": {
      "question": "Which step from the three pentagon areas to the product abc needs practice?",
      "choices": {
        "concept": {
          "label": "Seeing an equal-area triangle around each pentagon",
          "task": "Draw OA, OB and OC all the way to the original vertices. Identify the two pieces removed from the triangle OAB.",
          "card": "area-by-pieces"
        },
        "starting": {
          "label": "Turning the ratio into actual pentagon areas",
          "task": "Measure all areas in units of √3. Subtract the removed total from the original area, then distribute the remainder in the ratio 5:6:7."
        },
        "recognition": {
          "label": "Recognizing that each median bisects a cut",
          "task": "In the corner at A, draw the angle bisector to the midpoint of the cut edge. Explain why the two parts of that equilateral triangle have equal area.",
          "card": "equilateral-triangle-facts"
        },
        "carelessness": {
          "label": "Subtracting a full corner triangle from one pentagon",
          "task": "Write the area of the entire side-a cut in units of √3. Mark the part inside OAB and halve its area."
        },
        "timing": {
          "label": "Trying to find all the individual hexagon side lengths",
          "task": "On an untimed retry, work with a², b² and c². Use the pentagons to find just their pair sums before taking any square roots."
        },
        "connect": {
          "label": "Recovering the individual squares without assigning labels",
          "task": "Add all three pair sums and divide by two. Subtract a pair sum from that total to recover the missing square."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Use your side lengths to reconstruct the three pentagon areas. Check their sum and ratio before multiplying the three lengths."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2022-bmt-geometry-8": {
    "practiceCard": "trig-telescoping-product",
    "insight": "Successive central half-angles halve. The double-angle formula turns each new radius factor into a quotient with the previous angle.",
    "check": "For the square the radius must grow from 1 to √2. At the other end of the calculation, turn the limiting radius into an area.",
    "diagnostic": {
      "question": "Which step between the first square and the limiting circle needs practice?",
      "choices": {
        "concept": {
          "label": "Relating the new circumradius to the old radius",
          "task": "Draw one central wedge of the square and bisect it. Label the old radius as apothem and the new radius as hypotenuse.",
          "card": "regular-polygon-area"
        },
        "starting": {
          "label": "Finding the half-angle at the center",
          "task": "For an octagon, write down its full central angle and then halve it. Repeat for a polygon with 2ⁿ sides."
        },
        "recognition": {
          "label": "Turning the secants into a telescoping product",
          "task": "Solve the sine double-angle identity for sec θ. Compare the denominator for θ=π/8 with the numerator for θ=π/4.",
          "card": "double-angle"
        },
        "carelessness": {
          "label": "Dropping a factor of two or inverting the ratio",
          "task": "Test your expression for the first two radii. Verify r₂=√2 and check how many factors of two appear when the product ends at N."
        },
        "timing": {
          "label": "Trying to approximate each new radius numerically",
          "task": "On an untimed retry, write the first three secants as sine quotients and cancel before evaluating any trigonometric value.",
          "card": "trig-telescoping-product"
        },
        "connect": {
          "label": "Taking the small-angle limit and returning an area",
          "task": "Rewrite 2ᴺ⁻¹ sin(π/2ᴺ) as a constant times sin θ/θ. Find the radius limit in radians, then apply the circle area formula."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "For a fixed unit circle, the inscribed regular 2ᴺ-gon has perimeter 2ᴺ⁺¹ sin(π/2ᴺ). Relate this to your radius sequence and use the limiting circumference."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2021-pumac-division-a-number-theory-5": {
    "practiceCard": "bijection-method",
    "insight": "Count one free value per chain. Counting the arrows that stay inside the square is easier from their starting points.",
    "check": "Verify both the upper bound and attainability: distinct chains get distinct values, including when the domain extends outside the box.",
    "diagnostic": {
      "question": "Which step in counting the independent function values needs practice?",
      "choices": {
        "concept": {
          "label": "Seeing which input pairs must share a value",
          "task": "Start at (1,1) and apply T twice. Draw arrows between the three points and label each with the same function value."
        },
        "starting": {
          "label": "Turning a count of values into a count of chains",
          "task": "Draw chains of two and four vertices. Count vertices minus arrows in each, then apply the same count across the whole grid.",
          "card": "bijection-method"
        },
        "recognition": {
          "label": "Ruling out two separate chains that later merge",
          "task": "Compute the determinant of T. If Tᵃu=Tᵇv with a≥b, cancel b applications of T and state how u and v are related."
        },
        "carelessness": {
          "label": "Splitting the y-bound at the wrong x",
          "task": "Compare 50−x and 100−3x at x=24, 25 and 26. At x=33 and 34, check whether any positive y remains."
        },
        "timing": {
          "label": "Solving for inverse images and managing congruences",
          "task": "On an untimed retry, count starting points with T(x,y) still in the box. Write both upper bounds on y before doing a sum."
        },
        "connect": {
          "label": "Finishing the two arithmetic sums",
          "task": "Count the terms from 49 down to 25 and from 22 down to 1 in steps of three. Use first and last terms to compute each sum.",
          "card": "arithmetic-series"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "The update adds 2x+y to both coordinates. Track x−y and the factor by which 2x+y changes, then use those quantities to check which grid points can share a chain."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2022-smt-algebra-5": {
    "practiceCard": "am-gm",
    "insight": "Use the y² term twice. That brings all three variable exponents in the product up to four.",
    "check": "After AM–GM, reconstruct positive x, y and z from the equality conditions and check their product.",
    "diagnostic": {
      "question": "Which step in maximizing the expression with fixed xyz needs practice?",
      "choices": {
        "concept": {
          "label": "Finding a fixed product for AM–GM",
          "task": "Multiply x⁴, y² and z⁴ once each. Which variable is two powers short of making a pure power of xyz?",
          "card": "am-gm"
        },
        "starting": {
          "label": "Deciding what to maximize or minimize",
          "task": "Substitute xyz=10 into the first term. Factor 3 out of the three remaining terms and identify the quantity whose minimum is needed."
        },
        "recognition": {
          "label": "Choosing the two equal parts of the middle term",
          "task": "Split 4y² into two equal terms. Compute the product of the four new summands, including all numerical coefficients.",
          "card": "am-gm"
        },
        "carelessness": {
          "label": "Forgetting the coefficient outside the AM–GM sum",
          "task": "Write down the minimum after the factor of 3 has been removed. Put it back before subtracting from 1000."
        },
        "timing": {
          "label": "Substituting for z and expanding a two-variable expression",
          "task": "On an untimed retry, keep xyz intact. Look at exponents in a product of summands before choosing a substitution."
        },
        "connect": {
          "label": "Checking the equality values are attainable",
          "task": "Set all four summands equal to 20. Compute (xyz)⁴ from the resulting three equations and choose compatible signs."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Compare your candidate with the equality point x⁴=20, y²=10, z⁴=5. Identify the step that proves no larger value is possible."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2022-bmt-discrete-math-6": {
    "practiceCard": "complementary-counting",
    "insight": "Testing the arrangement with the largest linear coefficient settles whether any arrangement works. Failures then have two very small exponent gaps.",
    "check": "Include discriminant zero among failures, and give a triple with two equal slips exactly three ordered placements.",
    "diagnostic": {
      "question": "Which step in counting the successful coefficient draws needs practice?",
      "choices": {
        "concept": {
          "label": "Finding the best arrangement of the three coefficients",
          "task": "Try each possible linear coefficient from 1, 2 and 8. Check how choosing the largest affects both terms of the discriminant.",
          "card": "quadratic-formula"
        },
        "starting": {
          "label": "Counting failures instead of every possible success",
          "task": "With the largest exponent k in the middle coefficient, write the inequality for the best arrangement to fail. What does it say about the two downward gaps?",
          "card": "complementary-counting"
        },
        "recognition": {
          "label": "Listing every allowed pair of exponent gaps",
          "task": "List all unordered pairs of nonnegative integers whose sum is at most two. Convert each pair back to a triple with maximum exponent k."
        },
        "carelessness": {
          "label": "Including a repeated real root as a success",
          "task": "Test the slips 1, 1 and 2. Compute the best discriminant and compare the resulting number of distinct roots with the question."
        },
        "timing": {
          "label": "Testing all six coefficient arrangements for each draw",
          "task": "On an untimed retry, order only the exponents. Prove that moving the largest coefficient onto x cannot decrease the discriminant."
        },
        "connect": {
          "label": "Restoring draw order and respecting the exponent boundaries",
          "task": "For the triple (k,k,k−2), list the allowed k and the possible positions of the smallest draw. Repeat for three equal values."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "If you counted successes directly, group them by their largest exponent. For each group compare success plus failure with the number of ordered triples having that maximum."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2021-pumac-division-a-algebra-6": {
    "practiceCard": "factor-remainder-theorem",
    "insight": "Subtracting f(p) takes care of one root automatically. The coefficient of the first power of x−p decides whether that root is repeated.",
    "check": "Evaluate the quartic at the two proposed integer roots, then count both complex conjugates separately when summing moduli.",
    "diagnostic": {
      "question": "Which step in identifying the polynomial’s double attractors needs practice?",
      "choices": {
        "concept": {
          "label": "Recognizing what the second factor of x−p requires",
          "task": "Write g(x) = (x−p)h(x). Differentiate once and evaluate at p. Which condition on h(p) gives a second factor?",
          "card": "factor-remainder-theorem"
        },
        "starting": {
          "label": "Shifting the polynomial to test divisibility",
          "task": "Replace x by p+t. Identify the two coefficients that must vanish for divisibility by t², and note which one already vanishes."
        },
        "recognition": {
          "label": "Computing only the coefficient of the linear term",
          "task": "Find the t coefficient of (p+t)⁵ by choosing t from one factor. Apply the same rule to each power in f.",
          "card": "binomial-theorem"
        },
        "carelessness": {
          "label": "Interpreting the absolute value of a complex root",
          "task": "For 1+i√5 and its conjugate compute the distance from the origin. Add the two positive distances.",
          "card": "complex-basics"
        },
        "timing": {
          "label": "Expanding all higher powers of the shifted variable",
          "task": "On an untimed retry, discard every term of degree at least two in t immediately. Collect the constant and linear terms only."
        },
        "connect": {
          "label": "Finishing the quartic and keeping every root",
          "task": "Use the rational-root theorem on the monic quartic. Test 2 and −3, divide out their factors and solve the remaining quadratic.",
          "card": "rational-root-theorem"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "For each proposed attractor substitute x=p+t into f(x)−f(p). Check your method eliminates the constant and linear terms and accounts for all four roots."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2022-smt-general-19": {
    "practiceCard": "corner-circle-chain",
    "insight": "The centers lie on the square’s diagonal. The radii shrink by a constant factor, and disk areas shrink by its square.",
    "check": "The largest disk contributes only a quarter-disk inside the unit square. Every smaller disk contributes its full area.",
    "diagnostic": {
      "question": "Which step in finding the shaded corner area needs practice?",
      "choices": {
        "concept": {
          "label": "Writing the tangency equation for neighboring circles",
          "task": "Place two centers at (R,R) and (r,r). Compute their diagonal distance and equate it to the sum of their radii.",
          "card": "corner-circle-chain"
        },
        "starting": {
          "label": "Choosing the outer region from which to subtract disks",
          "task": "Draw the unit square with opposite corners at the origin and (1,1). Trace the part of the largest circle that lies inside it."
        },
        "recognition": {
          "label": "Using the square of the radius ratio",
          "task": "Take two successive radii q and q². Write the corresponding disk areas and divide to find the ratio of successive terms.",
          "card": "geometric-series"
        },
        "carelessness": {
          "label": "Subtracting the first circle twice",
          "task": "Write the first two terms you subtract from the unit square: the piece of the unit disk and the entire disk of radius q. Check where the infinite sum starts."
        },
        "timing": {
          "label": "Calculating every small radius separately",
          "task": "On an untimed retry, solve once for the ratio r/R. Express the second and third radii as powers of that ratio.",
          "card": "corner-circle-chain"
        },
        "connect": {
          "label": "Simplifying the infinite area sum",
          "task": "Rewrite q²/(1−q²) as 1/(q⁻²−1). Use q⁻¹ = 3+2√2 before rationalizing the final denominator.",
          "card": "geometric-series"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "If you summed the gaps instead of subtracting disks, draw the first gap and its scaled copy. Identify the area scale factor before summing."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2022-bmt-algebra-8": {
    "practiceCard": "finite-differences",
    "insight": "Knowing the product is monic supplies the one piece of information missing from the table of 2022 values.",
    "check": "Try three factors with values 1, 2, 4 at 0, 1, 2. Check that the next value is 13 and its third difference is 6.",
    "diagnostic": {
      "question": "Which step in extrapolating the product to 2022 needs practice?",
      "choices": {
        "concept": {
          "label": "Using the leading coefficient in a difference table",
          "task": "Compute the first difference of t³ + at². Track only the leading term as you take two more differences.",
          "card": "finite-differences"
        },
        "starting": {
          "label": "Replacing all the unknown factors by one polynomial",
          "task": "Replace 2022 by three and write P(t) = (t+x₁)(t+x₂)(t+x₃). Which coefficient do you know before using any tabulated values?"
        },
        "recognition": {
          "label": "Seeing why the exponential is easy to difference",
          "task": "Make two rows starting from 1, 2, 4, 8. Which sequence comes back when you subtract neighboring entries?",
          "card": "finite-differences"
        },
        "carelessness": {
          "label": "Losing the minus one in the correction",
          "task": "For m=3, form a difference table for 0, 0, 0, d. Compare its third difference with the difference between 3! and 1."
        },
        "timing": {
          "label": "Trying to solve for 2022 separate factors",
          "task": "On an untimed retry, work only with the degree, leading coefficient and listed values of P. Compute the last entry for m=3 before generalizing."
        },
        "connect": {
          "label": "Accounting for the last binomial coefficient",
          "task": "At t=m, compare the sum through j=m−1 with the full binomial sum. What is the omitted term?",
          "card": "binomial-theorem"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "If you built a polynomial that already fits the listed values, subtract it from P. Use the known roots and leading coefficient to identify the difference.",
          "card": "lagrange-interpolation"
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2021-pumac-division-a-combinatorics-4": {
    "practiceCard": "states-recursion-prob",
    "insight": "Stationary weights are useful even before equilibrium. Dividing each pad’s probability by its stationary weight gives quantities that average their neighbors at the next step.",
    "check": "Check both requirements: exhibit a finite crossing on 12 pads and bound the ratio for every time on each smaller board.",
    "diagnostic": {
      "question": "Which step in proving the first possible board size needs practice?",
      "choices": {
        "concept": {
          "label": "Writing the transition at a forced endpoint",
          "task": "On four pads start with one unit at each. Scale the next distribution by three: each endpoint sends three units inward, while each interior pad sends one left and two right.",
          "card": "states-recursion-prob"
        },
        "starting": {
          "label": "Representing the uniform start without fractions",
          "task": "At time t use n·3ᵗ times the actual probability. Write the integer vector at time zero and verify its total triples after one update."
        },
        "recognition": {
          "label": "Finding the stationary weights at the two ends",
          "task": "Balance flow across the first edge to get w₂/w₁. Repeat on an interior edge and then on the last edge, where the return jump is forced."
        },
        "carelessness": {
          "label": "Reading equilibrium as proof of a finite-time bound",
          "task": "On three pads the parity of the frog’s location switches on every jump. Starting uniformly, calculate the mass on odd pads at times zero, one and two."
        },
        "timing": {
          "label": "Simulating without a stopping condition",
          "task": "On an untimed retry, track the largest and smallest values of vᵢ/wᵢ as well as the raw masses. Form the bound B and stop once it certifies every later ratio."
        },
        "connect": {
          "label": "Proving the normalized ratios stay between their old extremes",
          "task": "Divide the update for pᵢ by wᵢ. Show the coefficients on the previous neighboring ratios are nonnegative and sum to one by stationarity.",
          "card": "states-recursion-prob"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Test your argument on the uniform three-pad start. Explain separately how it rules out temporary overshoots on smaller boards and establishes a finite crossing on twelve."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2022-smt-discrete-5": {
    "practiceCard": "indicator-variables",
    "insight": "A seat’s visibility only depends on how its occupant ranks among the students up to that row in that column.",
    "check": "The first row contributes zero safe students. In the fifth row each student is safe with probability four fifths.",
    "diagnostic": {
      "question": "Which step in counting the students hidden from the teacher needs practice?",
      "choices": {
        "concept": {
          "label": "Expressing a count as a sum of indicators",
          "task": "Define an indicator for one seat being visible. Write the total number visible as a sum over rows and columns, then take expectations.",
          "card": "indicator-variables"
        },
        "starting": {
          "label": "Choosing which students to compare",
          "task": "For a seat in row three mark just the students who could block it. Include its occupant when ranking the heights."
        },
        "recognition": {
          "label": "Getting the probability 1/r from symmetry",
          "task": "In the first r seats of a fixed column, list the possible positions of the tallest student. Why are these positions equally likely?",
          "card": "symmetry-probability"
        },
        "carelessness": {
          "label": "Counting visible students as safe phone users",
          "task": "Check rows one and two by hand. For each, write both the chance of being seen and the chance of being hidden."
        },
        "timing": {
          "label": "Trying to enumerate thirty-person seatings",
          "task": "On an untimed retry, compute the five visibility probabilities for one column and multiply their sum by the number of columns."
        },
        "connect": {
          "label": "Using linearity when seats share a column",
          "task": "For two successive rows, add their visibility indicators. Explain why their expectations add even though their visibility depends on some of the same heights.",
          "card": "indicator-variables"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Test your formula on a single column of three distinct students. List the six height orders and compare their average number hidden with your result."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2021-bmt-geometry-5": {
    "practiceCard": "power-of-a-point",
    "insight": "The midpoint of the tangent segment has two jobs. Its equal tangent lengths put it on PQ, and its position on the hypotenuse gives MT.",
    "check": "Place M, Q, T and P on one line and check both MP·MQ = 25 and PT = 4.",
    "diagnostic": {
      "question": "Which step in finding the common chord PQ would you like to practice?",
      "choices": {
        "concept": {
          "label": "Locating a point with equal power to the two circles",
          "task": "At the midpoint of AB, square each tangent length. Which line contains every point where these powers agree?",
          "card": "radical-axis"
        },
        "starting": {
          "label": "Getting a usable length from the right angle at T",
          "task": "Find AB from its two legs. Draw the circle with diameter AB and name three segments from its center of equal length.",
          "card": "thales-theorem"
        },
        "recognition": {
          "label": "Seeing why the midpoint lies on the common chord line",
          "task": "Start at P and Q. What is the power of each of these points to each circle, and how does this identify the equal-power line?",
          "card": "radical-axis"
        },
        "carelessness": {
          "label": "Choosing between 5 + 4 and 5 − 4 for MP",
          "task": "Sketch both possible orders of P and Q as seen from M. Use the tangent nearer Q to decide which point is nearer M."
        },
        "timing": {
          "label": "Trying to find the radii of both circles first",
          "task": "On an untimed retry, mark only the midpoint and the two tangent segments. Write a secant product before introducing any radii."
        },
        "connect": {
          "label": "Turning the tangent length into the chord length",
          "task": "With MP = 9, use the tangent–secant product to find MQ. Which two lengths have difference PQ?",
          "card": "power-of-a-point"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Put the midpoint at zero on a number line along PQ. Use the product of the two intersection coordinates and the nearer-tangent condition to test your ordering."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2020-pumac-division-a-geometry-4": {
    "practiceCard": "ellipse-properties",
    "insight": "The ellipse and the circle on diameter PQ share a length. The ellipse’s semiminor axis is exactly the circle’s radius.",
    "check": "Label all three half-lengths explicitly: the semimajor axis, the focal half-distance and the radius of D.",
    "diagnostic": {
      "question": "Which step from the moving circle’s center to the area ratio needs practice?",
      "choices": {
        "concept": {
          "label": "Recognizing the ellipse from a distance sum",
          "task": "Hold O and P fixed and draw several points X with OX + XP = R. Identify the foci and express the semimajor axis in terms of R.",
          "card": "ellipse-properties"
        },
        "starting": {
          "label": "Writing the distance equation for internal tangency",
          "task": "Draw the line joining the two centers through the point of tangency. Label the moving circle’s radius XP and read the large radius as a sum.",
          "card": "tangent-circles"
        },
        "recognition": {
          "label": "Finding the ellipse dimension encoded by PQ",
          "task": "Write the right-triangle identity for OPQ. Divide it by four and match its two known terms with a² and c² in the ellipse.",
          "card": "pythagorean-theorem"
        },
        "carelessness": {
          "label": "Using PQ as the radius of D",
          "task": "Mark the midpoint of PQ. Express the radius of D using the distance from that midpoint to P, then square the radius ratio."
        },
        "timing": {
          "label": "Introducing coordinates for the entire locus",
          "task": "On an untimed retry, write only the focal sum and the right-triangle equation. Use them to identify a and b before expanding any squares."
        },
        "connect": {
          "label": "Using the 1/100 area to get the final ratio",
          "task": "Insert a = R/2 in πab = πR²/100 and solve for b/R. Which direction must the radius ratio face before you square it?"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Scale the original circle to radius one. Check that your locus has major axis one and that its semiminor axis matches the radius you used for D."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2021-smt-geometry-5": {
    "practiceCard": "angle-addition",
    "insight": "The area asks for a product of two extended sides. Expanding it brings together exactly the terms from the tangent of 45°.",
    "check": "Trace each whole leg from A, and distinguish the product of the legs from the area of the triangle.",
    "diagnostic": {
      "question": "Which step in finding the area beyond the square would you like to revisit?",
      "choices": {
        "concept": {
          "label": "Combining two tangents when the angles sum to 45°",
          "task": "Write tan(20° + 25°) in terms of u = tan 20° and v = tan 25°. Set it equal to one and solve for u + v.",
          "card": "angle-addition"
        },
        "starting": {
          "label": "Finding lengths for the two extensions",
          "task": "Draw the small right triangle at B. Relative to angle BCE, which leg is opposite and which unit leg is adjacent? Repeat at D."
        },
        "recognition": {
          "label": "Seeing how the tangent identity simplifies the area",
          "task": "Expand (1 + u)(1 + v). Circle the three terms that appear together when you clear the denominator in tan(20° + 25°).",
          "card": "angle-addition"
        },
        "carelessness": {
          "label": "Using just the parts beyond the square as the legs",
          "task": "Trace AE from A through B, then AF from A through D. Label the full base and perpendicular height in the triangle area formula.",
          "card": "triangle-area-standard"
        },
        "timing": {
          "label": "Trying to evaluate the two tangents separately",
          "task": "On an untimed retry, keep both tangents as letters. Combine their angles before trying to evaluate any individual length."
        },
        "connect": {
          "label": "Getting the triangle area from the simplified product",
          "task": "Draw a rectangle with side lengths AE and AF. Locate triangle EAF in it and determine what fraction of the rectangle it occupies.",
          "card": "triangle-area-standard"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Replace 20° and 25° by two acute angles adding to 45°. Check which step of your argument explains why the area stays the same."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2021-bmt-discrete-math-6": {
    "practiceCard": "number-of-divisors",
    "insight": "Every prime exponent in nⁿ is a multiple of n. Each factor in its divisor count is therefore one more than a multiple of n.",
    "check": "Check the prime-power and two-prime cases separately, then substitute each survivor in the divisor-count formula.",
    "diagnostic": {
      "question": "Which step in finding all self-powers with 325 divisors needs practice?",
      "choices": {
        "concept": {
          "label": "Writing the divisor count for a self-power",
          "task": "Factor 12 as 2²·3. Write the exponents in 12¹² and count the choices of exponent for each prime in a divisor.",
          "card": "number-of-divisors"
        },
        "starting": {
          "label": "Finding a restriction on n before trying candidates",
          "task": "Reduce each factor ne+1 modulo n. What must n divide if their product equals 325?"
        },
        "recognition": {
          "label": "Restricting the case with two different primes",
          "task": "If two primes divide n, compare each of their divisor-count factors with n+1. How large can a multiple of 6 be under the resulting bound?"
        },
        "carelessness": {
          "label": "Using n instead of ne as the exponent",
          "task": "For n=81 write 81⁸¹ as one power of 3. Count the allowed exponents of 3 in a divisor, including zero.",
          "card": "exponent-tracking"
        },
        "timing": {
          "label": "Trying all divisors of 324 separately",
          "task": "Group the divisors into powers of two, powers of three and multiples of six. Which group has a sharper bound from the number of factors?"
        },
        "connect": {
          "label": "Proving the prime-power case is exhausted",
          "task": "Compare e·3ᵉ at e=3 and e=4 and explain why it strictly increases. Apply the separate bound on powers of two from n dividing 324."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Factor 325 and assign its factors to primes in n. Check that every proposed assignment reproduces both n and its exponents."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2020-pumac-division-a-number-theory-4": {
    "practiceCard": "p-adic-valuation",
    "insight": "A composite with two different prime factors cannot be the first distinguishing divisor. One of its prime-power factors would already distinguish the numbers.",
    "check": "After forcing f=4, check every smaller positive divisor before multiplying the class counts.",
    "diagnostic": {
      "question": "Where did the least distinguishing divisor count become difficult?",
      "choices": {
        "concept": {
          "label": "Seeing why the smallest distinguishing divisor is a prime power",
          "task": "Choose d=12 and a number divisible by 12. If a second number lacks 12, can it contain both 4 and 3? Apply the same reasoning to the full prime powers in any d."
        },
        "starting": {
          "label": "Translating the gcd into prime exponents",
          "task": "If pᵏ is the first divisor on which x and y differ, compare their divisibility by pᵏ⁻¹. Which exponent of p occurs in their gcd?",
          "card": "p-adic-valuation"
        },
        "recognition": {
          "label": "Ruling out an earlier difference at 3",
          "task": "Compare (4,6) and (4,10). Although each pair differs at divisor 4, what is the first distinguishing divisor in each case?"
        },
        "carelessness": {
          "label": "Counting ordered pairs only once",
          "task": "Choose a multiple of four and a number congruent to two modulo four with matching divisibility by three. Swap them and check the original conditions."
        },
        "timing": {
          "label": "Testing thousands of pairs individually",
          "task": "Make two rows for residues 0 and 2 modulo 4. Split each row by divisibility by 3 and fill the four counts up to 100.",
          "card": "casework-method"
        },
        "connect": {
          "label": "Showing that the counted pairs all work",
          "task": "Pick one number from each row with the same divisibility by 3. Check the divisors 1, 2, 3 and 4 in order, then compute the gcd with 4."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Test your count after replacing the upper bound 100 by 12. List the qualifying pairs in each divisibility-by-3 group and compare with your formula."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2021-smt-algebra-5": {
    "practiceCard": "circle-equation",
    "insight": "A rotation can change the direction of a point but preserves its distance from the origin. Find the two points at radius five first.",
    "check": "Choose the point requiring the smaller turn before taking the height-to-run ratio.",
    "diagnostic": {
      "question": "Which step in finding the parabola’s smallest rotation needs practice?",
      "choices": {
        "concept": {
          "label": "Finding the locus of points that can reach (5,0)",
          "task": "Rotate (5,0) about the origin through several trial angles. Which equation do all the possible starting points satisfy?",
          "card": "circle-equation"
        },
        "starting": {
          "label": "Combining the two coordinate equations",
          "task": "Write a general point on the original parabola. Substitute its two coordinates in the squared-distance formula.",
          "card": "distance-midpoint"
        },
        "recognition": {
          "label": "Reducing the fourth-degree equation",
          "task": "Replace x² by t in x⁴+x²=25. Which root of the resulting quadratic is allowed for t?"
        },
        "carelessness": {
          "label": "Confusing x² with the angle’s tangent",
          "task": "Draw a right triangle from the origin to (x,x²) for x>0. Label the rise and run and divide them in the correct order."
        },
        "timing": {
          "label": "Rotating the entire parabola algebraically",
          "task": "Instead of following all its points, follow the target backward around the origin. Which single distance condition replaces the rotation formulas?"
        },
        "connect": {
          "label": "Choosing the smaller of the two turns",
          "task": "Mark the two intersections above the horizontal axis. Compare their angles with the positive axis and identify the acute one.",
          "card": "polar-coordinates"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Place the source point at (5 cos θ,5 sin θ) in the first quadrant. Substitute into y=x² and check that your angle gives a point on both curves."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2021-bmt-algebra-8": {
    "practiceCard": "vietas-general",
    "insight": "Subtracting twice the pairwise root sum from the squared perimeter gives twice the squared hypotenuse.",
    "check": "Use the coefficient ratio to determine the shape, then use the constant term to determine its scale.",
    "diagnostic": {
      "question": "Which step in recovering the triangle from the cubic needs practice?",
      "choices": {
        "concept": {
          "label": "Reading the triangle’s data from the coefficients",
          "task": "Expand (w−a)(w−b)(w−c). Match the signs of its three lower coefficients with r, s and the given constant term.",
          "card": "vietas-general"
        },
        "starting": {
          "label": "Choosing which side to isolate",
          "task": "Label c as the hypotenuse. Replace a²+b² by c² in the sum of the three squared roots. Which side remains?"
        },
        "recognition": {
          "label": "Relating r² and s to the hypotenuse",
          "task": "Expand (a+b+c)² and remove twice the pairwise products. Apply Pythagoras to the remaining three terms.",
          "card": "pythagorean-theorem"
        },
        "carelessness": {
          "label": "Taking the wrong square root of the ratio",
          "task": "Square √2−1 and compare it with 3−2√2. Both the perimeter and hypotenuse are positive. Which sign is possible?"
        },
        "timing": {
          "label": "Trying to solve the cubic for three separate roots",
          "task": "Normalize by dividing the squared-root-sum equation by r². Recover c/r before considering the product of the three sides."
        },
        "connect": {
          "label": "Proving that the two legs are equal",
          "task": "Square a+b=√2 c, substitute c²=a²+b² and collect the result into one square. What does it say about a and b?"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Set the legs to t and ut with u>0. Substitute c=t√(1+u²) in the coefficient ratio and check which ratios u attain it before setting t."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2020-pumac-division-a-algebra-4": {
    "practiceCard": "products-over-roots",
    "insight": "At input 1 each pair contributes two single-index factors. Their multiplicities depend only on the number of possible partners.",
    "check": "Count occurrences of one fixed index before raising the single-index product to a power.",
    "diagnostic": {
      "question": "Which step in turning the pair product into polynomial values needs practice?",
      "choices": {
        "concept": {
          "label": "Turning roots into factors at input 1",
          "task": "Start with a monic quadratic with roots 2 and 3. Compute its value at 1 from the individual factors, then write the corresponding product for Q.",
          "card": "products-over-roots"
        },
        "starting": {
          "label": "Factoring the expression from one pair",
          "task": "Let u=1/rᵢ and v=1/rⱼ. Multiply (1−u)(1−v) and identify the factor contributed by this pair.",
          "card": "root-transformations"
        },
        "recognition": {
          "label": "Finding how many times each index appears",
          "task": "For four indices write all six unordered pairs and tally the appearances of index 1. Repeat the count mentally for ten indices."
        },
        "carelessness": {
          "label": "Confusing the number of pairs with the exponent",
          "task": "Count all one-index factors in the 45 pair factors in two ways. What exponent on a product of ten factors gives that total?"
        },
        "timing": {
          "label": "Trying to reconstruct all ten roots",
          "task": "Write the numerator and denominator of the product of (rᵢ−1)/rᵢ. Which two evaluations of P already give these products?",
          "card": "products-over-roots"
        },
        "connect": {
          "label": "Going from the ninth power to the requested log",
          "task": "Write u=log₂|P(1)|. Take base-two logarithms of 2=(|P(1)|/2)⁹ and solve the resulting linear equation."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Test your product formula on three nonzero roots, such as 2, 3 and 4. Compare the three pair factors with the repeated one-index factors."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2021-smt-number-theory-5": {
    "practiceCard": "brahmagupta-fibonacci",
    "insight": "Multiplying by the two conjugates of 1+3i gives two different square-sum representations with the same total.",
    "check": "Use the absolute values of both coordinates of each product and check that all four are distinct.",
    "diagnostic": {
      "question": "Which step in finding four possible values of n needs practice?",
      "choices": {
        "concept": {
          "label": "Multiplying two sums of squares",
          "task": "Expand (ac−bd)²+(ad+bc)². Identify the product of two sums of squares, then see what changes if d is replaced by −d.",
          "card": "brahmagupta-fibonacci"
        },
        "starting": {
          "label": "Using the supplied decomposition of 1538",
          "task": "Divide 15380 by 1538. Express the quotient as a sum of two squares and write down the two complex numbers with those coordinates."
        },
        "recognition": {
          "label": "Getting a second representation",
          "task": "Compare multiplying 13+37i by 1+3i and by 1−3i. Explain why the magnitudes agree even though the coordinates change.",
          "card": "complex-modulus-argument"
        },
        "carelessness": {
          "label": "Discarding a coordinate with a negative sign",
          "task": "Given (−98)²+76²=15380, list both positive choices of n it produces. Apply the same rule to the other pair."
        },
        "timing": {
          "label": "Testing integers one at a time",
          "task": "Use the fixed product 10·1538 and the square-sum identity to construct two pairs before testing any further n.",
          "card": "brahmagupta-fibonacci"
        },
        "connect": {
          "label": "Knowing when the list is complete",
          "task": "Check positivity and distinctness for the four coordinates you found. Which information in the problem now makes further searching unnecessary?"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Try the same construction on 10·13 using 13=2²+3². Record the two pairs and compare them with those found by your method."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2020-bmt-geometry-5": {
    "practiceCard": "similar-figures-ratios",
    "insight": "The next side is the hypotenuse of a corner triangle. Its squared length already gives the next area.",
    "check": "Start the series with the unit square and reduce the fraction before extracting the square-free part.",
    "diagnostic": {
      "question": "Which step in summing the areas of the nested squares needs practice?",
      "choices": {
        "concept": {
          "label": "Turning a new side length into an area ratio",
          "task": "Use an old square of side 2020. Mark the two legs at B leading to the new vertices. Compare the square of their hypotenuse with the area 2020².",
          "card": "similar-figures-ratios"
        },
        "starting": {
          "label": "Locating the weighted points on their sides",
          "task": "Compute the coordinates of A₂ and B₂ in the unit square. Which one is near B₁ and which is near C₁?"
        },
        "recognition": {
          "label": "Seeing why the same ratio applies again",
          "task": "Rotate the old and new points about the old center by a quarter-turn. Trace all four images of A′ and explain why the next four vertices form a square."
        },
        "carelessness": {
          "label": "Starting the series at the wrong square",
          "task": "List the areas for i=1, 2 and 3 in terms of r. Which term does r/(1−r) omit?",
          "card": "geometric-series"
        },
        "timing": {
          "label": "Expanding the large numerator",
          "task": "Simplify 2020²−2019²−1 using a difference of squares. Use this value to evaluate 1/(1−r)."
        },
        "connect": {
          "label": "Recovering a, b and the smallest c",
          "task": "Reduce 2020²/4038 first. Show why 1010 and 2019 are coprime, then identify the square part and the square-free part of the numerator."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Subtract the four congruent corner triangles from the old square. Compare their combined area fraction with 1−r from the side-length calculation."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2019-pumac-division-a-geometry-2": {
    "practiceCard": "orthocenter-properties",
    "insight": "The reflected orthocenter gives a length on the altitude. In triangle ABD that same altitude line is a base, so its unknown chord length cancels.",
    "check": "Use distances to the line BC for the area ratio, then report the fraction for the squared radius.",
    "diagnostic": {
      "question": "Which step in finding the squared circumradius needs practice?",
      "choices": {
        "concept": {
          "label": "Identifying the second point on the altitude",
          "task": "Reflect H across BC. Locate the reflected point on the altitude from A and use the orthocenter reflection property to identify it on the circumcircle.",
          "card": "orthocenter-properties"
        },
        "starting": {
          "label": "Using the given ratio of triangle areas",
          "task": "Draw both altitudes to the shared base BC. Write the ratio of their lengths, using ordinary positive distances.",
          "card": "same-base-area-ratio"
        },
        "recognition": {
          "label": "Eliminating the distance along BC",
          "task": "Draw right triangles ABF and DBF. Write the two Pythagorean equations and subtract before trying to find BF."
        },
        "carelessness": {
          "label": "Using a factor of five on squared lengths",
          "task": "Call FH one unit. Find AF and compare AF² with FH². Which multiplier belongs in the equation for 6²−2²?"
        },
        "timing": {
          "label": "Trying to find all three sides of ABC",
          "task": "Look at triangle ABD instead. Express its area using base AD and compare this with the three-side circumradius formula.",
          "card": "circumradius-area"
        },
        "connect": {
          "label": "Handling a perpendicular foot outside a segment",
          "task": "Draw the line AD as the base line of triangle ABD. Locate the perpendicular from B to that line and explain why its length still works in the area formula."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Use coordinates F=(0,0), B=(u,0), D=(0,d), A=(0,a). Solve for u² from the two known distances and a²=25d². Use it to check your radius."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2019-smt-general-17": {
    "practiceCard": "angle-between-lines",
    "insight": "The 20–21–29 triangle gives both rays’ rise and run. Their directions can be compared without finding either angle separately.",
    "check": "Measure both slopes from the same square side and verify that the requested angle is acute.",
    "diagnostic": {
      "question": "Which part of finding the angle between AX and AY needs practice?",
      "choices": {
        "concept": {
          "label": "Using slopes to subtract two directions",
          "task": "For slopes m and n of two rays, write the tangent of their angle difference. Try slopes 1/3 and 2 and check the simplification.",
          "card": "angle-between-lines"
        },
        "starting": {
          "label": "Recovering the side of the square",
          "task": "In right triangle XCY label the hypotenuse and the known leg. Find CX, then add BX to obtain the full square side.",
          "card": "pythagorean-theorem"
        },
        "recognition": {
          "label": "Finding the run of ray AY",
          "task": "Place AB horizontally. Mark CY=21 on the opposite side, then label DY before writing the rise and run from A to Y."
        },
        "carelessness": {
          "label": "Using the reciprocal slope for only one ray",
          "task": "Use A=(0,0) and mark X=(35,15), Y=(14,35). Write rise over run for both and check which ray is steeper."
        },
        "timing": {
          "label": "Approximating two inverse tangents",
          "task": "Put 5/2 and 3/7 directly into the angle-difference formula. Simplify its numerator and denominator separately.",
          "card": "angle-between-lines"
        },
        "connect": {
          "label": "Choosing the angle from its tangent",
          "task": "Place AX and AY within angle BAD. Bound the angle between the rays before using the fact that its tangent is one."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Rotate Y through a right angle about A onto the extension of BC. Compare the distance to X before and after rotation. Which triangles now match by SSS?",
          "card": "rotation-trick"
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2020-bmt-discrete-math-10": {
    "practiceCard": "crt",
    "insight": "Completing the square turns the image into square residues. Roots divisible by p produce p² times the same problem two exponents lower.",
    "check": "Include zero once in each prime-power count, including the lone class modulo one.",
    "diagnostic": {
      "question": "Where did counting the values of the quadratic modulo the prime powers get difficult?",
      "choices": {
        "concept": {
          "label": "Combining the 3-part and the 5-part",
          "task": "Choose one square modulo 9 and one modulo 5. Apply CRT to their roots and square the result. Explain why every pair of square residues can occur.",
          "card": "crt"
        },
        "starting": {
          "label": "Replacing x²+x by a square",
          "task": "Complete the square in 4(x²+x)+1. Why do the substitutions on both input and output permute the classes for odd n?"
        },
        "recognition": {
          "label": "Counting only the unit squares",
          "task": "For units a and b modulo 27 with a²=b², factor their difference. Can 3 divide both factors? Pair the unit roots to count different outputs.",
          "card": "eulers-totient"
        },
        "carelessness": {
          "label": "Counting the zero output more than once",
          "task": "List the squares of 0,3,6 modulo 9. Separate the number of roots you used from the number of different outputs."
        },
        "timing": {
          "label": "Tabulating every residue for high powers",
          "task": "At modulus 81, write every nonunit root as 3u. Which smaller modulus distinguishes the outputs 9u²?",
          "card": "p-adic-valuation"
        },
        "connect": {
          "label": "Factoring the double sum",
          "task": "Write the four terms for i,j from 0 to 1 as products of prime-power counts. Factor this small sum before extending the bounds to 4."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Test the method by listing x²+x modulo 15. Compare the number of outputs with the product of the two counts modulo 3 and 5."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2019-pumac-division-a-number-theory-6": {
    "practiceCard": "lte-lemma",
    "insight": "For an odd p, dividing the geometric sum by p separates two coprime factors of a square. For p=2 the equation becomes a Pell equation.",
    "check": "Check the original quotient for each surviving pair and include p once per pair in the final sum.",
    "diagnostic": {
      "question": "Which reduction in the prime-pair search needs practice?",
      "choices": {
        "concept": {
          "label": "Explaining why exactly one p divides the geometric sum",
          "task": "Set q=1+pt. Expand qʲ modulo p², then sum from j=0 to p−1. Where do you use that p is odd?",
          "card": "lte-lemma"
        },
        "starting": {
          "label": "Extracting a restriction from integrality",
          "task": "Reduce qᵖ−1 modulo p using Fermat. Which number one away from q must be a multiple of p?",
          "card": "fermats-little-theorem"
        },
        "recognition": {
          "label": "Proving the two factors are coprime",
          "task": "Take a prime divisor r of q−1 other than p. Reduce each term of 1+q+⋯+qᵖ⁻¹ modulo r. Could r divide the sum divided by p?"
        },
        "carelessness": {
          "label": "Missing a prime or keeping a composite",
          "task": "List even m up to 14 having an odd prime factor. Compute m²+1 for each, check primality, and label the possible p."
        },
        "timing": {
          "label": "Squaring large numbers to test candidates",
          "task": "For q=197 reduce q modulo 11 first. Evaluate the quotient for p=7 modulo 11 and compare it with the list of square residues.",
          "card": "squares-mod-small"
        },
        "connect": {
          "label": "Knowing the p=2 list is exhaustive",
          "task": "Apply the inverse Pell step (3q−4s,3s−2q) to (17,12) and then to (3,2). Use q²=2s²+1 to explain why the descent works for every s≥2.",
          "card": "pell-equation"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Test your search on the smaller bound p,q≤40. Exhibit all pairs you retain and give the reason each rejected odd value of p cannot work."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2019-smt-discrete-4": {
    "practiceCard": "geometric-distribution",
    "insight": "A blue draw leaves the drawer in exactly the same state. Only a red draw changes the chance of success on the next draw.",
    "check": "Include the successful red draw in each wait.",
    "diagnostic": {
      "question": "Which part of the two-red-sock waiting time needs practice?",
      "choices": {
        "concept": {
          "label": "Recognizing the wait for a red draw",
          "task": "In a drawer with one red and two blue socks, write the probabilities that the first red appears on draw 1, 2 or 3. Which geometric distribution is this?",
          "card": "geometric-distribution"
        },
        "starting": {
          "label": "Tracking what stays in the drawer",
          "task": "Starting from two red and one blue, list the contents after a blue draw and after a red draw. Count the total socks in each case."
        },
        "recognition": {
          "label": "Changing the probability after the first red",
          "task": "Set aside a drawn red sock and insert a blue one. What is the chance of a red draw now? Does another blue draw change it?"
        },
        "carelessness": {
          "label": "Counting only the blue failures",
          "task": "With one red remaining, compare the number of blue draws before success with the total number of draws through success. Which one does x count?"
        },
        "timing": {
          "label": "Listing arbitrarily long draw sequences",
          "task": "Split the process at the first red. For each phase, use its fixed chance of success to find the mean number of draws.",
          "card": "geometric-distribution"
        },
        "connect": {
          "label": "Combining the two waits",
          "task": "Name the draw count up to the first red and the additional count through the second red. Express x as their sum before taking expectations.",
          "card": "expected-value"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Let E₁ be the expected remaining draws with one red. Condition on the next sock, solve that equation and use E₁ in the equation for two reds.",
          "card": "states-recursion-prob"
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2020-bmt-geometry-4": {
    "practiceCard": "tangent-facts",
    "insight": "One perpendicular serves twice. The radius to a tangency point is also the perpendicular bisector of the entire sightline chord.",
    "check": "Include the visible floor between Alice and the pillar and keep the sign of the radical coefficient.",
    "diagnostic": {
      "question": "Where did your visible-floor diagram stop matching the sightlines?",
      "choices": {
        "concept": {
          "label": "Finding the limiting sightlines",
          "task": "Draw the two rays from Alice that just touch the pillar. Mark where each radius is perpendicular to its ray and continue each ray to the outer wall.",
          "card": "tangent-facts"
        },
        "starting": {
          "label": "Getting the first central angle",
          "task": "In triangle AOT label the hypotenuse 10 and the short leg 5. Find the angle at O and the length AT.",
          "card": "special-right-triangles"
        },
        "recognition": {
          "label": "Locating the exit of a tangent ray",
          "task": "Treat the whole segment AU as a chord of the outer circle. Drop the perpendicular from O to AU and compare AT with TU."
        },
        "carelessness": {
          "label": "Losing the minus sign in the answer",
          "task": "For one side, write sector OTU minus triangle OTU before doubling. Read p from the signed coefficient of the radical."
        },
        "timing": {
          "label": "Subtracting the whole shadow at once",
          "task": "Mark rays from O through both tangencies and both exits. Shade the near annular sector first, then compute just one remaining visible side piece.",
          "card": "circular-segment"
        },
        "connect": {
          "label": "Deciding which side of the tangent is visible",
          "task": "Place a test point inside triangle OTU and another on the outer arc TU. Trace the segments to A and decide which point lies behind the pillar."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Start with the entire disk. Subtract the wedge between Alice’s two tangent rays and restore the area in that wedge before the pillar. Compare this with your sector sum."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2019-pumac-division-a-geometry-7": {
    "practiceCard": "circle-equation",
    "insight": "Both circles pass through P. Using P as the origin makes their equations share the same quadratic terms and gives the line PY by subtraction.",
    "check": "Keep every coordinate in the same translated frame when testing the midpoint of BC.",
    "diagnostic": {
      "question": "Which step in locating Z on the trapezoid needs another look?",
      "choices": {
        "concept": {
          "label": "Getting a line from two circles",
          "task": "Write two circle equations through (0,0), each with quadratic part x²+y². Subtract them. Which two common points lie on the resulting line?",
          "card": "radical-axis"
        },
        "starting": {
          "label": "Placing the short base on the correct side",
          "task": "Put A at the origin and B at (21,0). Compute the height from the trapezoid’s area. Try both possible horizontal displacements of D and check angle ADC."
        },
        "recognition": {
          "label": "Making the circle equations short",
          "task": "Translate P to the origin, then write the circle through B and C as x²+y²+ux+vy=0. Use just B and C to obtain two linear equations for u and v.",
          "card": "circle-equation"
        },
        "carelessness": {
          "label": "Taking the already-known intersection",
          "task": "Substitute y=43x in the first circle and factor out x. Which root represents P, and which one gives the coordinates of Y?"
        },
        "timing": {
          "label": "Computing both circle centers and radii",
          "task": "Work with the coefficients of x and y in each circle equation. Find their common chord by subtraction before calculating any center or radius."
        },
        "connect": {
          "label": "Checking the final intersection with BC",
          "task": "Average the translated B and C coordinates. Substitute that point into 27y=14x−186, then use the length of BC to recover BZ."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check your construction against coordinates with A=(0,0), B=(21,0), C=(12,12), D=(5,12). Translate your proposed Z relative to P and test whether it lies on XY.",
          "card": "coordinate-bash"
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2019-smt-general-21": {
    "practiceCard": "geometric-series",
    "insight": "The 31 textboxes remain available at every stage. Count the new images and the retained one together for each starting image.",
    "check": "Compare both neighboring stages and use stage zero for the initial seven images.",
    "diagnostic": {
      "question": "Which part of the image-pool update needs practice?",
      "choices": {
        "concept": {
          "label": "Turning one stage into a growth factor",
          "task": "Start with one image and 31 textboxes. Count the new memes, then count all images available at the start of the next stage. Repeat with two starting images.",
          "card": "geometric-series"
        },
        "starting": {
          "label": "Deciding which pool changes",
          "task": "Draw two columns for images and textboxes at stages 0 and 1. In each column mark exactly what the problem says is retained."
        },
        "recognition": {
          "label": "Removing the factor of seven",
          "task": "Write the image count as 7 times a power. Divide both sides of the threshold comparison by 7. What number must that power exceed?"
        },
        "carelessness": {
          "label": "Starting the count one stage too early",
          "task": "Check your expression at s=0 and s=1. Do these give 7 and the count from one full update?"
        },
        "timing": {
          "label": "Computing millions of individual memes",
          "task": "Replace 32 by 2⁵. Use 2¹⁰=1024 to compare 32⁴ with a million, then check the preceding power.",
          "card": "exponent-laws"
        },
        "connect": {
          "label": "Proving this is the first qualifying stage",
          "task": "Write consecutive powers bracketing one million. Explain why the monotone growth rules out every earlier stage."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Reduce the textbox count to 3 and begin with two images. List the first three stage counts and see whether your proposed updating rule reproduces them."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2020-bmt-geometry-7": {
    "practiceCard": "power-of-a-point",
    "insight": "P is equidistant from A and O. In the power equation that equality turns the two pieces of chord AQ into a product involving the whole chord.",
    "check": "Distinguish the radius of Γ from the circumradius of AOC when you use the chord product.",
    "diagnostic": {
      "question": "Which length relation on the chord AQ was hard to find?",
      "choices": {
        "concept": {
          "label": "Using the power of P in the larger circle",
          "task": "Draw the line OP through the circle in both directions. Multiply its two distances from P to the circle and equate the result to PA times PQ.",
          "card": "power-of-a-point"
        },
        "starting": {
          "label": "Getting the circumradius of AOC",
          "task": "Drop the altitude from O to chord AC and label both half-chords. Use the resulting triangle area in the circumradius formula.",
          "card": "circumradius-area"
        },
        "recognition": {
          "label": "Seeing why OP can be replaced by AP",
          "task": "List the three vertices equidistant from the circumcenter P. Identify the equality that simplifies 100−OP²."
        },
        "carelessness": {
          "label": "Using the whole chord in the wrong product",
          "task": "Mark A, P and Q in order. Write PQ as a difference of two lengths measured from A before substituting into the power equation."
        },
        "timing": {
          "label": "Finding coordinates for Q separately",
          "task": "Expand AP(AQ−AP)=100−AP² and cancel equal terms. Can you obtain AP/AQ directly from AP?"
        },
        "connect": {
          "label": "Justifying the order of A, P and Q",
          "task": "Compare OP with 10. Starting at A and moving toward the interior point P, where is the second crossing of the circle?"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Use the midpoint of AO and the right angle at Q to write two cosine expressions for angle QAB. Equate them to check AQ.",
          "card": "thales-theorem"
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2019-pumac-division-a-geometry-3": {
    "practiceCard": "geometric-probability",
    "insight": "In the half-square x≥y, only the bottom and right sides can impose the tightest distance restrictions.",
    "check": "Find the probability in the full square before squaring its reduced numerator and denominator.",
    "diagnostic": {
      "question": "Which part of turning circle containment into a probability needs practice?",
      "choices": {
        "concept": {
          "label": "Turning containment into distance bounds",
          "task": "On a unit square place the center at (0.6,0.4). Label its four distances to the sides. Which of those distances can limit the radius throughout the half-square x≥y?",
          "card": "geometric-probability"
        },
        "starting": {
          "label": "Removing the absolute value",
          "task": "Sketch the line x=y. In each half of the square, write the radius without absolute value signs. Explain how reflection acts on the radius."
        },
        "recognition": {
          "label": "Locating the corner off the diagonal",
          "task": "Set the radius x−y equal to both y and 1−x. Solve these two equations and check that the point lies in the chosen half-square."
        },
        "carelessness": {
          "label": "Doubling the wrong region",
          "task": "Shade the acceptable triangle below y=x. Reflect the triangle and mark the points common to both copies. How much area is counted twice?"
        },
        "timing": {
          "label": "Following a changing circle for every center",
          "task": "Draw just the two lines x−y=y and x−y=1−x. Test one point near the diagonal to choose the correct side of each."
        },
        "connect": {
          "label": "Measuring the triangle’s area",
          "task": "Use the segment from (0,0) to (1,1) as a base. Drop a perpendicular from (2/3,1/3) and find its length, or subtract the two areas under the boundary lines.",
          "card": "triangle-area-standard"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "At a fixed x in the lower half-square find the vertical interval of valid y. Compare the lower endpoints for x=1/2 and x=3/4. Where do the formulas switch?"
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2019-smt-geometry-7": {
    "practiceCard": "centroid-division",
    "insight": "The parallels locate E and F at the same fraction of the way from G to the base vertices. This determines both the base and the height of DEF.",
    "check": "Use the original 9–10–17 side lengths only when computing the original triangle’s area.",
    "diagnostic": {
      "question": "Which ratio in the centroid construction needs another look?",
      "choices": {
        "concept": {
          "label": "Placing the parallel through the centroid",
          "task": "Mark the ratio AG:GD on median AD. Compare GM with DB using similar triangles and then use DB=BC/2.",
          "card": "centroid-division"
        },
        "starting": {
          "label": "Choosing the two triangles at E",
          "task": "Trace the line from B through E to G and the line from C through E to M. Identify the parallel sides in the two triangles meeting at E."
        },
        "recognition": {
          "label": "Converting GE/EB into GE/GB",
          "task": "Draw GB as four equal pieces with GE taking one piece. Label EB and the whole GB. Transfer the same split to GC to locate F.",
          "card": "similar-figures-ratios"
        },
        "carelessness": {
          "label": "Using the wrong height for DEF",
          "task": "Let G have height 4 above BC. Move a quarter of the way from G toward B; find E’s height. Which height enters the area with base EF?"
        },
        "timing": {
          "label": "Solving for DE and DF before finding the area",
          "task": "Mark EF as a fraction of BC. Measure the height of EF above BC as a fraction of A’s height. Multiply those fractions before computing any lengths."
        },
        "connect": {
          "label": "Converting the area ratio into a number",
          "task": "Find the semiperimeter of the 9–10–17 triangle. Check each of the four factors in Heron’s formula, take the square root, then apply your area ratio.",
          "card": "herons-formula"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Place B and C at (−1,0) and (1,0) and send A to (0,1) by an affine map. Find E from two line equations. Which ratio survives when you return to the original triangle?",
          "card": "affine-transformations"
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2020-bmt-discrete-math-9": {
    "practiceCard": "matrix-multiplication",
    "insight": "A point returns when its three-shuffle displacement has two integer coordinates. Integer row subtractions simplify those two tests without changing the points that pass.",
    "check": "Include zero and exclude one in both coordinate counts.",
    "diagnostic": {
      "question": "Which step in counting the returning points needs practice?",
      "choices": {
        "concept": {
          "label": "Moving the fractional parts to the end",
          "task": "Replace x by x+1 in both shuffle coordinates. Repeat with y+1. What happens to the fractional parts after the next shuffle?",
          "card": "floor-basics"
        },
        "starting": {
          "label": "Writing down three shuffles",
          "task": "Apply the shuffle twice to (x,y), keeping the integer coefficients. Apply it once more and record the two rows of the resulting matrix.",
          "card": "matrix-multiplication"
        },
        "recognition": {
          "label": "Turning a return into an integer condition",
          "task": "For x=1/4, list three numbers with fractional part x. Use their differences from x to express what the first shuffled coordinate must satisfy after three steps."
        },
        "carelessness": {
          "label": "Counting points on the boundary",
          "task": "List the x in [0,1) with 38x integral. For x=0 and x=1/38, separately list all y in [0,1) with 2y−8x integral."
        },
        "timing": {
          "label": "Searching through pairs of fractions",
          "task": "Start with the two displacement rows (34,20) and (20,14). Subtract rows to reduce the y-coefficients from 20 and 14 to 6 and 2, then eliminate y."
        },
        "connect": {
          "label": "Knowing whether every candidate really returns",
          "task": "From integers 38x and T=2y−8x reconstruct W=38x+3T, V=T+2W and U=W+V. Identify the two displacements in your reconstruction."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Draw a half-open lattice parallelogram with sides (2,0) and (1,2). Pair lattice points on opposite open edges, count the retained corners and compare the total with its area.",
          "card": "picks-theorem"
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2019-pumac-division-a-combinatorics-5": {
    "practiceCard": "stars-and-bars",
    "insight": "Once the minimum draws and the reserve are set aside, each extra bundle of five goes to one person or stays at the store.",
    "check": "Check that your count includes taking just the five mandatory draws.",
    "diagnostic": {
      "question": "Where did counting the candy allocations get difficult?",
      "choices": {
        "concept": {
          "label": "Turning an upper bound into stars and bars",
          "task": "Give five labeled people at most two identical bundles. Add a sixth box for unused bundles and list what goes in it when nobody takes a bundle.",
          "card": "stars-and-bars"
        },
        "starting": {
          "label": "Finding the five minimum draws",
          "task": "Write the smallest positive allowed draw for each person, including the person numbered 5. How many candies do those minima use?"
        },
        "recognition": {
          "label": "Deciding whether the line order restricts the count",
          "task": "Choose five legal residue-class amounts totaling 65. Compare every partial total with 65. Could any person reach an empty set of eligible amounts?"
        },
        "carelessness": {
          "label": "Counting the bars in the leftover model",
          "task": "Draw six boxes in a row for five people and the store. Count the separators between boxes, then place ten stars among them.",
          "card": "stars-and-bars"
        },
        "timing": {
          "label": "Summing a separate count for every total",
          "task": "For a chosen tuple of extras, compute ten minus its sum. How does recording this one number let you count all totals at once?"
        },
        "connect": {
          "label": "Recovering the original draws from bundles",
          "task": "Use the six box counts (0,2,1,0,3,4). Reconstruct the five candy draws and the final stock, then recover all six box counts from them."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Count outcomes taking exactly j extra bundles for j=0, 1 and 2. Find the binomial sum when the upper limit is 10 and collapse it with the hockey-stick identity.",
          "card": "hockey-stick"
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2019-smt-discrete-5": {
    "practiceCard": "digit-sum-carries",
    "insight": "Adding one changes the digit sum according to the number of nines at the right-hand end of the number.",
    "check": "Check the digit budget and give a number pattern attaining each endpoint.",
    "diagnostic": {
      "question": "Which part of finding the two extreme digit sums needs practice?",
      "choices": {
        "concept": {
          "label": "Accounting for the carry",
          "task": "Compare the digit sums of 4299 and 4300. List the digits that lose nine and the digit that gains one. Repeat with a number ending in three nines.",
          "card": "digit-sum-carries"
        },
        "starting": {
          "label": "Choosing what to count in k",
          "task": "Compare adding one to 9092 and to 2099. Both have two nines. Which nines determine how the digit sum changes?"
        },
        "recognition": {
          "label": "Using the multiple-of-five condition",
          "task": "Reduce 153−9t modulo 5. Find the smallest nonnegative t giving zero and the gap between successive valid values."
        },
        "carelessness": {
          "label": "Keeping the endpoints inside the digit budget",
          "task": "Compare 16·9 and 17·9 with 152. Cross off every trailing-nine count that would already use too much of the digit sum."
        },
        "timing": {
          "label": "Trying to list all possible integers k",
          "task": "Make a table indexed only by the trailing-nine count. Begin at the smallest admissible count and jump by five until the budget runs out."
        },
        "connect": {
          "label": "Proving that the extreme sums occur",
          "task": "For each extreme t, append a zero and then t nines to a string of ones. How many ones give total digit sum 152, and why does the zero stop the carry?"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Apply your rule to the smaller case S(k)=26. Exhibit a number with two trailing nines, add one and check the predicted digit sum directly."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2020-bmt-geometry-6": {
    "practiceCard": "prism-pyramid-volumes",
    "insight": "The perpendicular bisector plane of a long edge contains the entire opposite edge. Its triangular section is a base for both halves.",
    "check": "Label the base triangle and the two perpendicular heights before using the pyramid volume formula.",
    "diagnostic": {
      "question": "Which part of finding the tetrahedron’s volume needs practice?",
      "choices": {
        "concept": {
          "label": "Finding a plane perpendicular to the long edge",
          "task": "Mark the midpoint M of AB. Given CA=CB and DA=DB, locate C and D relative to the perpendicular bisector plane of AB. Which triangle in that plane cuts the solid?",
          "card": "perpendicular-bisector-locus"
        },
        "starting": {
          "label": "Locating the second length-6 edge",
          "task": "Label one edge AB with length 6. In each face containing AB, mark the two sides of length 5. Which edge still needs a length?"
        },
        "recognition": {
          "label": "Getting the sides of the triangular section",
          "task": "Draw face ABC with base AB=6 and sides of length 5. Find the median CM. Repeat in face ABD and label the three sides of MCD."
        },
        "carelessness": {
          "label": "Using the correct height for each pyramid",
          "task": "Use MCD as the base and A as the apex. Locate the foot of the perpendicular from A. What is the height, and how does it change for apex B?",
          "card": "prism-pyramid-volumes"
        },
        "timing": {
          "label": "Spending too long finding a dihedral angle",
          "task": "Cut the 4,4,6 section in half to find its area. Use that section as a base and complete the volume calculation using only lengths."
        },
        "connect": {
          "label": "Combining the two halves",
          "task": "Write the two pyramid volumes with the area of MCD as a common factor. Which original edge gives the sum of their heights?"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Try the box construction. Find the three squared side lengths from face diagonals 5, 5 and 6, then subtract the four corner pyramids.",
          "card": "isosceles-tetrahedron"
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2019-pumac-division-a-geometry-4": {
    "practiceCard": "distance-midpoint",
    "insight": "Moving perpendicular to BC preserves the difference of squared distances to B and C. The midpoint gives their sum.",
    "check": "Label AB² with c and AC² with b before applying the weights.",
    "diagnostic": {
      "question": "Which step in recovering the two squared side lengths needs practice?",
      "choices": {
        "concept": {
          "label": "Seeing why A and X give the same difference",
          "task": "Put B at (−3,0) and C at (3,0). For a point (u,v), subtract its two squared distances. Which coordinate disappears, and which one stays fixed along AX?",
          "card": "distance-midpoint"
        },
        "starting": {
          "label": "Choosing an origin for the diagram",
          "task": "Sketch BC horizontally with its midpoint F at zero. Label B and C, then draw AX. Which coordinate can you reuse when you write A and X?"
        },
        "recognition": {
          "label": "Using the median length to get a second equation",
          "task": "Write the median formula for AF in triangle ABC. Substitute BF=3 and AF²=247. Which combination of b and c do you obtain?",
          "card": "apollonius-theorem"
        },
        "carelessness": {
          "label": "Reversing b and c in the final sum",
          "task": "Mark B and C with their distances 3 and 5 from X. Identify the larger of AB² and AC² from the signed difference. Label the coefficient of that larger square in 2c+3b."
        },
        "timing": {
          "label": "Trying to find both heights above BC",
          "task": "Write the two squared-distance equations for X and subtract them before solving for a height. Then add the corresponding equations for A using AF²."
        },
        "connect": {
          "label": "Using the sum and difference together",
          "task": "On two lines write c+b=512 and c−b=−16. Add them to isolate c, then verify your value of b in both equations."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Draw circles centered at B and C through X. Locate their radical axis using BC and X, then write the power of A with respect to each circle.",
          "card": "radical-axis"
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2019-smt-geometry-6": {
    "practiceCard": "power-of-a-point",
    "insight": "The altitude line gives both a pair of intersecting chords and a common base for the two triangles in BDCE.",
    "check": "Mark A, H, D and E in order on the altitude line before reading off DE.",
    "diagnostic": {
      "question": "Where did finding the area of BDCE get difficult?",
      "choices": {
        "concept": {
          "label": "Pairing the four chord segments",
          "task": "Mark the intersection H of chords BC and AD. Trace each complete chord and write the product of its two pieces. Which unknown does the equality determine?",
          "card": "power-of-a-point"
        },
        "starting": {
          "label": "Splitting the 13–14–15 triangle",
          "task": "Look for two right triangles with a common leg, hypotenuses 13 and 15, and other legs that sum to 14. Label BH, HC and AH.",
          "card": "triangle-13-14-15"
        },
        "recognition": {
          "label": "Choosing a base for the concave quadrilateral",
          "task": "Draw segment DE inside BDCE. Use it as the base of both triangles and drop perpendiculars from B and C to its line. What do their heights add to?",
          "card": "quadrilateral-diagonal-area"
        },
        "carelessness": {
          "label": "Using HD where the problem gives DE=AD",
          "task": "Place H at zero on a vertical number line, A at 12 and D at −15/4. Reflect A across D to place E, then measure DE."
        },
        "timing": {
          "label": "Solving for several extra side lengths",
          "task": "Leave BD, CD, BE and CE unlabelled. Express the area using just DE and BC. Which single chord calculation will supply the missing length?"
        },
        "connect": {
          "label": "Using a height that lands beyond the base",
          "task": "Extend DE through H. For triangles BDE and CDE, mark the distances from B and C to the extended line. Explain why each distance is a valid height."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Use H as the origin, with B=(−5,0), C=(9,0) and A=(0,12). Write the circle through the three points and use its second vertical intercept to check D."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2020-bmt-discrete-math-7": {
    "practiceCard": "bounding-diophantine",
    "insight": "After shifting each variable down by one, the product grows too quickly for all three variables to be at least three.",
    "check": "Shift each sorted triple back and count its distinct orderings.",
    "diagnostic": {
      "question": "Which step in finding all the ordered triples needs practice?",
      "choices": {
        "concept": {
          "label": "Turning a two-variable equation into factor pairs",
          "task": "Starting with yz=2y+2z+6, expand (y−2)(z−2). What constant completes the product, and which positive factor pairs give y≤z?",
          "card": "sfft"
        },
        "starting": {
          "label": "Finding a useful shift",
          "task": "Expand (a−1)(b−1)(c−1). Use the given equation to replace abc−ab−bc−ca. Express the result in the shifted variables."
        },
        "recognition": {
          "label": "Bounding the smallest shifted variable",
          "task": "Assume 3≤x≤y≤z. Bound xyz below by a multiple of z and 2(x+y+z+2) above using z. Can those bounds overlap?",
          "card": "bounding-diophantine"
        },
        "carelessness": {
          "label": "Counting a triple with two equal entries",
          "task": "List the different orders of (3,3,7). Repeat for (2,4,13) and explain the difference.",
          "card": "multiset-permutations"
        },
        "timing": {
          "label": "Searching over large values of the last variable",
          "task": "Fix x=2 and rewrite yz=y+z+4 as a product. Use its positive divisors to finish the case without trying successive z."
        },
        "connect": {
          "label": "Checking that the case split covers every triple",
          "task": "Sort x,y,z. Use the shifted equation to exclude x=0 and then x≥3. Which cases still need a factor-pair list?"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Use your method to recover the solutions with a=2≤b≤c. Give an upper bound on b that proves your list is complete."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2019-pumac-division-a-number-theory-4": {
    "practiceCard": "double-counting",
    "insight": "Each index i contributes once for every power of two from 2 through i. Count the same contributions one power at a time.",
    "check": "Check both the interval for your divisor and the entire interval above it.",
    "diagnostic": {
      "question": "Which step in the binary logarithm sum needs practice?",
      "choices": {
        "concept": {
          "label": "Counting the contributions from one power of two",
          "task": "For n=10, list the indices that reach 2, then 4, then 8. Add the three counts and compare with the sum of the ten floors.",
          "card": "double-counting"
        },
        "starting": {
          "label": "Reading the floor of the logarithm",
          "task": "Write the values of the summand for i=1 through 9. Circle each index at which the value increases."
        },
        "recognition": {
          "label": "Summing the thresholds",
          "task": "Write 2+4+⋯+2ᵏ as twice a geometric sum. Use k=3 to check both endpoints before substituting the formula.",
          "card": "geometric-series"
        },
        "carelessness": {
          "label": "Losing an endpoint in a threshold count",
          "task": "When n=8, list all i from 1 to n with i≥8. Use that list to decide whether the general count is n−2ʲ or n−2ʲ+1."
        },
        "timing": {
          "label": "Testing divisibility one n at a time",
          "task": "On 1024≤n<2018 the divisibility test is n dividing 2036. Compare half of 2036 with the left endpoint. Which possible divisors remain?"
        },
        "connect": {
          "label": "Proving the candidate is the largest",
          "task": "For k=9, locate 1013 between consecutive powers of two. Explain why no larger n in that interval divides 1013, then check the k=10 interval."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Try your method with n<16. List f(n) for n=8 through 15 and check whether your method identifies the largest qualifying n."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2019-smt-discrete-6": {
    "practiceCard": "choose-modulus",
    "insight": "A nonzero running residue forces the next nonzero entry. The four multiples of three only affect whether the first slot is safe.",
    "check": "Check the number of ones and twos in the forced order, then check the first slot.",
    "diagnostic": {
      "question": "Where did counting the safe running sums get difficult?",
      "choices": {
        "concept": {
          "label": "Deciding which nonzero residue is safe next",
          "task": "Draw two circles labelled 1 and 2. From each circle try adding 1 or 2 modulo 3. Keep the arrows that avoid 0 and label them with the entry added.",
          "card": "choose-modulus"
        },
        "starting": {
          "label": "Separating entries that leave the sum unchanged",
          "task": "Sort 1 through 13 into residue classes modulo 3. Which entries can be removed from the interior of a safe order without changing later residues?"
        },
        "recognition": {
          "label": "Finding the forced order of ones and twos",
          "task": "Start a row with 2. Use the allowed transitions to fill nine places and count the twos. Repeat with 1 and compare each row with the available residues."
        },
        "carelessness": {
          "label": "Allowing a multiple of three in the first slot",
          "task": "Compare the partial sums modulo 3 for (3,1,4) and (1,3,4). Why does deleting the 3 hide a failure in only one order?"
        },
        "timing": {
          "label": "Counting all 13! labelled arrangements",
          "task": "Ignore the four zeros. Choose five of nine slots for the ones and fill the rest with twos. How many residue orders did this count?",
          "card": "multiset-permutations"
        },
        "connect": {
          "label": "Combining the order condition with the first-slot condition",
          "task": "Fix the order of the nine nonmultiples. Choose the four zero positions uniformly. Does fixing the order change the chance that the first slot is nonzero?",
          "card": "conditional-probability"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Try your count on 1, 2, 3, 4. Enumerate the safe orders and compare their fraction with the probability your method predicts."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2020-bmt-algebra-7": {
    "practiceCard": "useful-factorizations",
    "insight": "The same reciprocal condition first makes three differences sum to zero and then cancels two terms in their product.",
    "check": "Multiply the three denominators before converting the fraction to the requested integer.",
    "diagnostic": {
      "question": "Where did the cyclic sum of cubes get stuck?",
      "choices": {
        "concept": {
          "label": "Using the cube identity when three terms sum to zero",
          "task": "Set z=−x−y and simplify x³+y³+z³. Factor the result and compare it with 3xyz.",
          "card": "useful-factorizations"
        },
        "starting": {
          "label": "Finding three quantities to name",
          "task": "Write the bases of the three cubes in a column. Add the entries and underline the hypothesis that fixes their sum.",
          "card": "useful-factorizations"
        },
        "recognition": {
          "label": "Choosing what to keep in the product expansion",
          "task": "Expand (ab−1)(bc−1)(ca−1) by the number of minus signs chosen. Express each group using abc, a+b+c and ab+bc+ca.",
          "card": "symmetric-polynomial-strategies"
        },
        "carelessness": {
          "label": "Losing the factor from the denominators",
          "task": "Write all three differences as fractions. Multiply the denominators and check whether 24 is the numerator or the whole product."
        },
        "timing": {
          "label": "Expanding each cube took too long",
          "task": "On a fresh page, replace all three cubes by a single product before multiplying any terms."
        },
        "connect": {
          "label": "Connecting the zero sum to the given product",
          "task": "Multiply the reciprocal condition by abc. Mark the two opposite terms it cancels when you expand the product of the three numerators."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Keep p=abc symbolic in your calculation. Check whether your expression for the cubic sum simplifies to 3(p²−1)/p before substituting 5."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2020-bmt-discrete-math-6": {
    "practiceCard": "complementary-counting",
    "insight": "A subset fails the cutoff precisely when every element comes from the first thousand. The difference of the two subset counts exposes the power of three.",
    "check": "Check that the empty set cancels, and that the next higher power of three fails.",
    "diagnostic": {
      "question": "Which part of the maximum-and-divisibility argument needs practice?",
      "choices": {
        "concept": {
          "label": "Applying lifting the exponent to this base",
          "task": "Compare 2−1 and 4−1 modulo 3. Rewrite the exponent using base 4, then count the threes in the new exponent.",
          "card": "lte"
        },
        "starting": {
          "label": "Turning the maximum condition into a count",
          "task": "Use the set {1,2,3,4,5} with cutoff 3. Cross out all subsets of {1,2,3} and count the survivors.",
          "card": "complementary-counting"
        },
        "recognition": {
          "label": "Choosing a modulus to certify the exact exponent",
          "task": "Use Euler’s theorem to reduce 2¹⁰²⁰ modulo 27. From that residue, decide whether 9 and 27 divide 2¹⁰²⁰−1.",
          "card": "eulers-theorem"
        },
        "carelessness": {
          "label": "Subtracting the empty set twice",
          "task": "Compute the small example both as 32−8 and as (32−1)−(8−1). Identify the empty set in both counts.",
          "card": "complementary-counting"
        },
        "timing": {
          "label": "Computing a large power modulo 27",
          "task": "Compute 2⁹ modulo 27, square the residue, and reduce the exponent 1020 before doing another multiplication."
        },
        "connect": {
          "label": "Connecting the subset count to a valuation",
          "task": "Factor the smaller power of two out of the difference. Explain why only the remaining odd factor can contribute a three."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Use your method on exponent differences 6 and 18. Check the exact powers of three dividing 2⁶−1 and 2¹⁸−1 before returning to 1020."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2019-pumac-division-a-algebra-5": {
    "practiceCard": "products-over-roots",
    "insight": "Fixing one exponent turns a row into a polynomial value. The row containing the omitted pair needs its own polynomial.",
    "check": "Isolate the missing factor before evaluating at 1, and count the sign reversals.",
    "diagnostic": {
      "question": "Which step in collapsing the double product was difficult?",
      "choices": {
        "concept": {
          "label": "Evaluating a product with one root removed",
          "task": "Factor x⁵−1 and remove x−1 before setting x=1. Recover the product of 1−u over the four nontrivial fifth roots.",
          "card": "products-over-roots"
        },
        "starting": {
          "label": "Seeing a polynomial in each row",
          "task": "Fix a nontrivial cube root v and let w run over the fifth roots. Write the polynomial whose value at v equals the whole row.",
          "card": "products-over-roots"
        },
        "recognition": {
          "label": "Why the last exponents give every nontrivial root",
          "task": "List the nonzero residues modulo 7 and double each one modulo 7. Prove the same map is injective modulo 2017.",
          "card": "roots-of-unity"
        },
        "carelessness": {
          "label": "Handling the missing pair and the signs",
          "task": "For orders 3 and 5, list the factors in the row with a=0. Count the other rows and the minus signs when you reverse their factors."
        },
        "timing": {
          "label": "Multiplying individual complex numbers",
          "task": "Evaluate the order-3 by order-5 example using only polynomial values. Keep a separate line for the shortened row."
        },
        "connect": {
          "label": "Joining the two polynomial evaluations",
          "task": "Derive the nontrivial-root product for general n. Circle the two places it applies, first with n=2019 and then with n=2017."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Try fixing the other exponent in the order-3 by order-5 example. Track the sign of each full column and compare your final product with 15."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2019-pumac-division-a-combinatorics-4": {
    "practiceCard": "symmetry-probability",
    "insight": "Track the order in which relevant types next appear. Draws of types already accounted for can be skipped.",
    "check": "If the marked card is the last new type, the collection stops with exactly one copy.",
    "diagnostic": {
      "question": "Where did the stopping rule make the probability hard to count?",
      "choices": {
        "concept": {
          "label": "Why the order of first appearances is uniform",
          "task": "For three equally likely types A, B and C, pair draw histories by relabeling. Explain why all six orders of discovery have the same chance.",
          "card": "symmetry-probability"
        },
        "starting": {
          "label": "Choosing when to stop and condition",
          "task": "Pause the collection at the first marked card. List the possible numbers of unseen types and the rank of the marked card corresponding to each.",
          "card": "conditional-probability"
        },
        "recognition": {
          "label": "Choosing which future draws matter",
          "task": "Suppose only two types remain unseen. Ignore every draw except those two and the marked type. In which first-appearance orders will the collection finish before another marked card?",
          "card": "symmetry-probability"
        },
        "carelessness": {
          "label": "Mixing up one copy and at least two",
          "task": "With two equally likely types, list the possible ranks of the marked type and compute its chance of being a singleton. Then take the complement.",
          "card": "complementary-counting"
        },
        "timing": {
          "label": "Summing over an unlimited number of packs",
          "task": "Replace the record of every future pack by the order of first appearances among the relevant labels. Compute the singleton chance for zero, one and two unseen types."
        },
        "connect": {
          "label": "Combining the conditional chances",
          "task": "Make six rows with columns for unseen types, probability of that row and conditional singleton probability. Which column determines the averaging weights?"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Try your count with three types. As a check, condition on whether the marked type is first, second or last to appear, then compare the two probabilities."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2019-smt-algebra-5": {
    "practiceCard": "products-over-roots",
    "insight": "Every triple omits a different root. The four omissions give exactly the factors in one value of the quartic.",
    "check": "Test the normalization by doubling every coefficient and checking that the product of the triple sums stays fixed.",
    "diagnostic": {
      "question": "Which step in turning the four triple sums into a product needs work?",
      "choices": {
        "concept": {
          "label": "Recognizing a polynomial value from its linear factors",
          "task": "Use g(x)=3(x−2)(x+1). Find (5−2)(5+1) from g(5), keeping track of the leading coefficient.",
          "card": "products-over-roots"
        },
        "starting": {
          "label": "Seeing what all four factors have in common",
          "task": "Call the sum of all four roots s. Beside each triple sum, write the missing root and express the triple using s."
        },
        "recognition": {
          "label": "Finding the evaluation point without solving for the roots",
          "task": "Compare the cubic coefficient of 36∏(x−rᵢ) with the given quartic. What single number do you now know?",
          "card": "vietas-general"
        },
        "carelessness": {
          "label": "Losing the leading coefficient",
          "task": "Double all the coefficients of the original quartic. Check how f(1), the roots and the desired product each change.",
          "card": "products-over-roots"
        },
        "timing": {
          "label": "Trying to solve the quartic",
          "task": "Stop after computing the sum of the roots. Use the factorization of f to evaluate all four factors together."
        },
        "connect": {
          "label": "Connecting Vieta to the evaluation",
          "task": "Write the factored polynomial at a general input t. Substitute the root sum for t and match its four factors to the four triples."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Test your expansion with roots 0, 1, 2 and 3. Compare its value with the monic polynomial at 6 before retrying the given quartic."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2020-bmt-algebra-8": {
    "practiceCard": "cauchy-schwarz",
    "insight": "A dot product can produce one of the mixed cubic terms. Swapping the variables supplies the other one.",
    "check": "Check that your constant works for all real inputs and is forced by an equality example.",
    "diagnostic": {
      "question": "Where did the proof of the best constant get stuck?",
      "choices": {
        "concept": {
          "label": "Writing the radical as a product of vector lengths",
          "task": "Expand (t²−2)². Find the square you must add to recover t⁴+4. Compare this pair of components with (t²,2).",
          "card": "vector-dot-product"
        },
        "starting": {
          "label": "Finding a plausible best constant",
          "task": "On the diagonal try x=y=0, 1 and 2. Subtract the radical from the left side each time. Which value forces the strongest lower bound?"
        },
        "recognition": {
          "label": "Pairing components to produce a cubic",
          "task": "Keep (x²,2) as one vector. From the two components 2y and y²−2 choose the order that gives a term in x²y. Bound that dot product.",
          "card": "cauchy-schwarz"
        },
        "carelessness": {
          "label": "Losing a factor of two",
          "task": "Write out the dot product and its version with x and y swapped. Add them before dividing both sides by two."
        },
        "timing": {
          "label": "Expanding the square of the entire inequality",
          "task": "Work on the single term x²y. Try to get it from a two-component dot product, leaving the term y²x for a second bound."
        },
        "connect": {
          "label": "Combining a bound with an equality example",
          "task": "Once you have proved that 4 works, substitute x=y=2 in the original expression. Explain why every smaller constant fails."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Test your upper bound at (2,2) for sharpness and at (2,−2) for sign restrictions. Identify the step that certifies the bound for all real inputs."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2019-pumac-division-a-algebra-6": {
    "practiceCard": "recursive-counting",
    "insight": "Even and odd neighbors leave the same three smaller targets when their units digits are removed.",
    "check": "Count the all-zero representation once, and give negative remaining targets a count of zero.",
    "diagnostic": {
      "question": "Which part of counting the weak binary representations needs another look?",
      "choices": {
        "concept": {
          "label": "Why even and odd neighbors have equal counts",
          "task": "Write down the possible units digits for 8 and 9. Remove each digit and halve the remainder. Pair the cases giving the same smaller target.",
          "card": "recursive-counting"
        },
        "starting": {
          "label": "Choosing a digit to fix first",
          "task": "List the possible units digits of 13. For each one, write the number the higher digits must represent after you shift them down one place.",
          "card": "base-conversion"
        },
        "recognition": {
          "label": "Keeping just enough counts when the target doubles",
          "task": "Write the recurrence for F(2t), F(2t−1) and F(2t−3) at t=8. Use the equal adjacent pairs to identify which three earlier counts you need.",
          "card": "recursive-counting"
        },
        "carelessness": {
          "label": "Counting zero or negative remainders",
          "task": "List all digit strings for 0, 1 and 2, treating extra leading zeros as the same string. Check that your initial recurrence reproduces all three counts."
        },
        "timing": {
          "label": "Filling hundreds of entries in a table",
          "task": "Start with (4,2,1) at t=4. Make two rows by doubling t and check the resulting counts at 8 and 16 by the units-digit recurrence."
        },
        "connect": {
          "label": "Returning from the table to the odd target",
          "task": "Write the allowable units digits for 512 and 513 in two rows. Pair the three resulting remainders after halving to justify using the same table entry."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Test your count at 8 and 9 by multiplying (1+x+⋯+x⁵) for the units digit by the corresponding factors for weights 2, 4 and 8. Compare the two coefficients."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2019-smt-algebra-6": {
    "practiceCard": "conjugate-both-sides",
    "insight": "A quadratic with real coefficients takes the same value at z and its conjugate exactly when its output is real.",
    "check": "List the distinct outputs in a separate column before adding them.",
    "diagnostic": {
      "question": "Which step in finding the real outputs needs practice?",
      "choices": {
        "concept": {
          "label": "Turning a real output into a condition on the input",
          "task": "Conjugate each term of z²−z+2/9. Subtract the result from the original polynomial and factor the difference.",
          "card": "conjugate-both-sides"
        },
        "starting": {
          "label": "Using the two roots to recover the polynomial",
          "task": "Multiply (z−1/3)(z−2/3). Explain why the leading coefficient determines the scale of the polynomial."
        },
        "recognition": {
          "label": "Using the unit circle in each branch",
          "task": "List the real points on the unit circle. Then use z times its conjugate equals 1 in the branch where their sum is 1.",
          "card": "complex-basics"
        },
        "carelessness": {
          "label": "Counting two inputs with the same output",
          "task": "Find the two points with real part 1/2 on the unit circle. Compare their quadratic values before including them in your sum.",
          "card": "complex-basics"
        },
        "timing": {
          "label": "Solving for the two nonreal inputs separately",
          "task": "Given z²−z+1=0, read off z²−z and evaluate the polynomial. Exhibit just one unit input to show the value occurs."
        },
        "connect": {
          "label": "Checking that every candidate is attained",
          "task": "For each candidate real output, write down one point on the unit circle giving it. Explain why the two factors in the conjugate equation exhaust the possibilities."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Draw the real axis and the line x=1/2. Mark the four intersections with the unit circle and compare the distinct outputs from your method."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2021-fall-amc-12a-25": {
    practiceCard: "uniform-overcount",
    insight: "A common translation preserves distinct entries and cycles their sum through all residues.",
    check: "Check the shift argument on an odd composite modulus as well as a prime.",
    diagnostic: {
      "question": "What made the residue count difficult?",
      "choices": {
        "concept": {
          "label": "Why a shift reaches each sum exactly once",
          "card": "modular-inverse",
          "task": "For m=9 list 4t modulo 9. Repeat for m=8, then explain exactly where the oddness assumption enters."
        },
        "starting": {
          "label": "Spotting an operation that preserves distinctness",
          "card": "uniform-overcount",
          "task": "Shift (1,2,3,4) together modulo 7. Record what stays distinct and what changes about its sum."
        },
        "recognition": {
          "label": "Choosing between translations and fixed differences",
          "card": "bijection-method",
          "task": "Fix three distinct nonzero offsets from the first entry. Solve for that entry, then compare this reconstruction with counting all translated tuples."
        },
        "carelessness": {
          "label": "Keeping the order of the four entries",
          "card": "permutations-combinations",
          "task": "Fix the first residue and count ordered offsets for m=5. Swap two offsets and check whether the tuple changes."
        },
        "timing": {
          "label": "Extracting the coefficient after counting",
          "card": null,
          "task": "Starting with the three linear factors, obtain the linear coefficient without expanding the full polynomial. Check it by expansion afterward."
        },
        "connect": {
          "label": "I understood the steps but could not connect them.",
          "task": "Explain why translation partitions all tuples into equal groups and why each group contributes exactly one acceptable sum. Then divide the total count."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Test your counting method on m=5 by listing the valid tuples with one entry fixed. Identify which part of your argument generalizes to every odd modulus."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    },
  },
  "2018-amc-10b-20": {
    practiceCard: "linear-recurrence",
    insight: "The terms grow, but their six-step increments repeat.",
    check: "Test the jump on two indices six apart before applying it to 2018.",
    diagnostic: {
      "question": "Which step in the recurrence needs another look?",
      "choices": {
        "concept": {
          "label": "Why repeating two consecutive terms is enough",
          "card": "periodic-sequences",
          "task": "For the shifted recurrence g(n)=g(n−1)−g(n−2), show why the ordered pair of consecutive values determines the next pair."
        },
        "starting": {
          "label": "Seeing a pattern despite the growing terms",
          "card": "periodic-sequences",
          "task": "Tabulate the first eight terms and compare terms six positions apart. State a conjecture before extending the table."
        },
        "recognition": {
          "label": "Choosing a shift or combining equations",
          "card": "linear-recurrence",
          "task": "Try subtracting n+1 from f(n). Compare the resulting recurrence with the one obtained by eliminating f(n−2) in the original equation."
        },
        "carelessness": {
          "label": "Matching 2018 to the correct initial term",
          "card": "periodic-sequences",
          "task": "Write 2018 as six times an integer plus a remainder. Check your indexing on n=8 before jumping to 2018."
        },
        "timing": {
          "label": "Getting past the first few terms efficiently",
          "card": null,
          "task": "Rebuild the six-step jump without listing more than eight terms. Use it to find f(62) before retrying the original index."
        },
        "connect": {
          "label": "I understood the steps but could not connect them.",
          "task": "Prove the six-step jump, choose a base index with the same remainder as 2018, and write the number of jumps between them."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Apply your rule to the first eight terms and find the first equality that still needs proof before you can jump to 2018."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    },
  },
  "1999-aime-7": {
    practiceCard: "complementary-counting",
    insight: "Count the multiples of one label, then decide whether that count brings the switch back to A.",
    check: "Separate products with zero factors of two from products with exactly one.",
    diagnostic: {
      "question": "Where did the switch count become difficult?",
      "choices": {
        "concept": {
          "label": "Counting how often one switch advances",
          "card": "number-of-divisors",
          "task": "Fix the exponents at (8,9,7). List the six labels that advance this switch, then generalize the three independent choices."
        },
        "starting": {
          "label": "Recognizing a return to position A",
          "card": "modular-basics",
          "task": "Trace one switch for eight advances. Mark exactly when it returns to A before considering any labels."
        },
        "recognition": {
          "label": "Choosing which products to count",
          "card": "complementary-counting",
          "task": "Write the conditions for a product to have fewer than two factors of two. Compare counting those cases with enumerating all successful products."
        },
        "carelessness": {
          "label": "Avoiding overlaps in the parity cases",
          "card": "complementary-counting",
          "task": "Make separate rows for zero and one factor of two. Check which row contains (2,3,5) and which contains (2,2,5)."
        },
        "timing": {
          "label": "Counting without simulating every switch",
          "card": null,
          "task": "Redo just the failing cases on triples from 1 through 6, then extend your count to 10."
        },
        "connect": {
          "label": "I understood the steps but could not connect them.",
          "task": "Start with one label. Translate its number of multiples into a product, then explain why divisibility of that product by four answers the switch question."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Run your method on labels with exponents from zero through two. Track one switch by hand and compare its final position with your prediction."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    },
  },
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
    diagnostic: {
      "question": "Which part of the octagon argument would you like to work on?",
      "choices": {
        "concept": {
          "label": "Why the corner triangles are congruent",
          "card": "triangle-congruence",
          "task": "Mark the right angle, hypotenuse and one equal leg in the two bottom corners. State the congruence test before doing any algebra."
        },
        "starting": {
          "label": "Spotting the useful right triangle",
          "card": "pythagorean-theorem",
          "task": "Hide the solution and mark just one corner cut off by a slanted side. Label its legs using the side lengths of the rectangle."
        },
        "recognition": {
          "label": "Choosing between coordinates and corner triangles",
          "card": null,
          "task": "Sketch both setups. In each, circle the first equation that uses the equal side lengths. Continue with the setup that has fewer unknowns."
        },
        "carelessness": {
          "label": "Checking the equation for the side length",
          "card": "quadratic-formula",
          "task": "Substitute your candidate into the unsquared leg-length diagram and check that both setbacks are positive."
        },
        "timing": {
          "label": "Getting from the diagram to an equation efficiently",
          "card": null,
          "task": "Redraw a single corner from memory. Time just the setup, then compare your equation with the solution."
        },
        "connect": {
          "label": "I understood the steps but could not connect them.",
          "task": "Write the equalities that force matching setbacks across the rectangle. Use those equalities to label the legs in a single Pythagorean equation."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Reconstruct your diagram up to the last length you can justify. If you used coordinates, write one side length as a distance between your chosen points."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    },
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
  },
  "2015-utah-state-math-contest-junior-16": {
    "practiceCard": "sign-chart",
    "insight": "A square root needs its whole radicand nonnegative. Here the radicand is a product of three factors, so its sign changes at −1, 2/3 and 1, not only at 2/3.",
    "check": "Test x=0 in the original function: the radicand is 2 and the denominator is −1, so 0 is in the domain and any choice that excludes it is false.",
    "diagnostic": {
      "question": "Which step in finding the domain needs practice?",
      "choices": {
        "concept": {
          "label": "Which conditions define the domain",
          "task": "List every operation in f that can fail: an even root of a negative number and a zero denominator. Write one condition for each."
        },
        "starting": {
          "label": "Factoring the radicand",
          "task": "Factor x²−1 and list the three numbers where the radicand can change sign before testing any interval."
        },
        "recognition": {
          "label": "Making a sign chart for three factors",
          "task": "Mark −1, 2/3 and 1 on a line and find the sign of (x−1)(x+1)(3x−2) on each of the four intervals.",
          "card": "sign-chart"
        },
        "carelessness": {
          "label": "Keeping only one factor",
          "task": "Check a value such as x=0 that your domain excludes. If it makes the radicand positive, find the factor you dropped."
        },
        "timing": {
          "label": "Reading what the question asks",
          "task": "The question asks which statement holds for every x in the domain. Test each choice at x=−1 and x=0 instead of looking for an exact description."
        },
        "connect": {
          "label": "I understood the steps but could not connect them.",
          "task": "Write the domain as a union of intervals first. Then check each choice at the endpoints and at one interior point of each interval."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "If you simplified f first, check that the simplified form has the same domain as the original at x=0 and x=−1."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2020-utah-state-math-contest-senior-4": {
    "practiceCard": "difference-of-squares",
    "insight": "The point (1,4) gives two equations in a and b. Factoring a²−4b² lets the linear equation substitute into it at once.",
    "check": "With b=0 the set B still contains only points where √y is defined, so B is the ray x=1, y≥0, not the whole line.",
    "diagnostic": {
      "question": "Which step in identifying the intersection needs practice?",
      "choices": {
        "concept": {
          "label": "Turning membership into equations",
          "task": "Write what (1,4)∈A and (1,4)∈B each say about a and b, as two equations."
        },
        "starting": {
          "label": "Solving for a and b",
          "task": "Use a+2b=1 to simplify a²−4b² before substituting anything.",
          "card": "difference-of-squares"
        },
        "recognition": {
          "label": "Using the factorization",
          "task": "Factor a²−4b² and replace the factor a+2b by 1. Solve what is left for b.",
          "card": "difference-of-squares"
        },
        "carelessness": {
          "label": "Forgetting where √y is defined",
          "task": "Take y=−1 and decide whether (1,−1) satisfies the condition for B."
        },
        "timing": {
          "label": "Describing the two sets",
          "task": "After finding a and b, rewrite each set's condition and sketch both sets before comparing them with the choices."
        },
        "connect": {
          "label": "I understood the steps but could not connect them.",
          "task": "Find a and b first. Then substitute them into the definitions of A and B and describe each set separately before intersecting."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "If you tested the choices instead, substitute a=1 and b=0 into both conditions and check one point of each choice, including a point with y negative."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2015-chmmc-individual-12": {
    "practiceCard": "tangency-equation",
    "insight": "Tangency of a quadratic and a line at t means their difference is a multiple of (x−t)². Subtracting two such differences cancels p completely.",
    "check": "Solve the three pair sums together: t₁+t₂=−6, t₂+t₃=−1 and t₁+t₃=−4. The answer is half of their total, −11/2.",
    "diagnostic": {
      "question": "Which step in locating the three points of tangency needs practice?",
      "choices": {
        "concept": {
          "label": "Writing tangency as a square",
          "task": "Write p(x)−L(x) for a line tangent to p at x=t, using the leading coefficient a of p.",
          "card": "tangency-equation"
        },
        "starting": {
          "label": "Seeing that p touches each line once",
          "task": "Explain why a parabola cannot touch one line at two points, so the three points lie on three different pieces."
        },
        "recognition": {
          "label": "Subtracting to eliminate p",
          "task": "Subtract the tangency equations for two lines and factor the right side as a difference of squares."
        },
        "carelessness": {
          "label": "Matching the coefficients",
          "task": "For L₃−L₁=20x+40, match the coefficient of x and the constant term, and solve for t₁+t₃.",
          "card": "comparing-coefficients"
        },
        "timing": {
          "label": "Checking that the answer is consistent",
          "task": "Find a from one pair of lines and check that the other two pairs give the same a."
        },
        "connect": {
          "label": "I understood the steps but could not connect them.",
          "task": "Write the three tangency equations, subtract them in pairs, and read off one sum of two points from each difference."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "If you wrote p with unknown coefficients and set three discriminants to zero, compare your equations with the subtracted forms and recheck t₁+t₃."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2020-lehigh-math-contest-23": {
    "practiceCard": "tangency-equation",
    "insight": "Set the target x−y equal to k and ask for which k the line meets the curve. The extreme k makes the line tangent, and a discriminant detects it.",
    "check": "The answer must keep both logarithms defined: at y=√3/3 and x=4√3/3 both x+2y and x−2y are positive.",
    "diagnostic": {
      "question": "Which step in minimizing x−y needs practice?",
      "choices": {
        "concept": {
          "label": "Combining the logarithms",
          "task": "Rewrite log₄(x+2y)+log₄(x−2y)=1 as one equation without logarithms, and list the conditions the logarithms impose.",
          "card": "log-rules"
        },
        "starting": {
          "label": "Bringing in the target",
          "task": "Set k=x−y, substitute x=y+k and collect a quadratic in y."
        },
        "recognition": {
          "label": "Using the discriminant for an extreme value",
          "task": "Write the condition for the quadratic in y to have a real root and solve it for k.",
          "card": "tangency-equation"
        },
        "carelessness": {
          "label": "Losing the radical",
          "task": "Solve 16k²−48≥0 again and keep the square root: k≥√3, not k≥3."
        },
        "timing": {
          "label": "Checking the domain",
          "task": "Find the point where k=√3 and check that x+2y>0 and x−2y>0 there."
        },
        "connect": {
          "label": "I understood the steps but could not connect them.",
          "task": "Turn the logarithms into x²−4y²=4, then write x−y=k as a line and ask when the line meets the curve."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "If you parametrized the curve or used calculus, check that your minimizing point satisfies x−2y>0 and gives x−y=√3."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2020-chmmc-individual-14": {
    "practiceCard": "law-cosines-60-120",
    "insight": "d₁²+d₂²−4a²=±d₁d₂ is the Law of Cosines in the triangle with base 2a at an angle of 60° or 120°, so both graphs are arcs of two circles.",
    "check": "The circles through F₁ and F₂ have radius R=2a/√3 and centres R apart, and the answer a²=(29+2√109)/4 gives 144.",
    "diagnostic": {
      "question": "Which step in finding a² needs practice?",
      "choices": {
        "concept": {
          "label": "Reading the equation as a Law of Cosines",
          "task": "Name the triangle whose sides are d₁, d₂ and 2a, and write the Law of Cosines for the angle opposite 2a.",
          "card": "law-cosines-60-120"
        },
        "starting": {
          "label": "Naming the distances",
          "task": "Write x²+(y+a)² and x²+(y−a)² as squared distances to two named points."
        },
        "recognition": {
          "label": "Seeing the graphs as arcs",
          "task": "Describe the points that see a fixed segment at 60°, and at 120°, and draw both sets for one segment.",
          "card": "inscribed-angle-theorem"
        },
        "carelessness": {
          "label": "Ordering the four points",
          "task": "Mark the arcs that Z₁ and Z₄ lie on and the arcs that Z₂ and Z₃ lie on, then name the two chords Z₁Z₃ and Z₂Z₄."
        },
        "timing": {
          "label": "Solving for the radius",
          "task": "Write each chord's distance from its centre with the chord-length formula, then use the distance between the centres.",
          "card": "chord-length"
        },
        "connect": {
          "label": "I understood the steps but could not connect them.",
          "task": "Translate the equations into angles, the angles into two circles, and the four points into two overlapping chords before computing anything."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "If you used coordinates for the line, check that your points satisfy the 60° equation at Z₁ and Z₄ and the 120° equation at Z₂ and Z₃."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "1955-ahsme-29": {
    "practiceCard": "tangent-chord-angle",
    "insight": "The two semicircles share the tangent line at R. The chords RA and RB turn every angle in the figure into half an arc.",
    "check": "Two tangents can meet at a+b or at 180°−(a+b), depending on where P lies. In the figure P is inside triangle ARB, which gives a+b.",
    "diagnostic": {
      "question": "Which step in measuring angle APB needs practice?",
      "choices": {
        "concept": {
          "label": "The tangent-chord angle",
          "task": "State the angle between a tangent and a chord through the point of tangency in terms of the arc it cuts off.",
          "card": "tangent-chord-angle"
        },
        "starting": {
          "label": "Drawing the chords",
          "task": "Draw RA, RB and the common tangent at R, and mark each angle that is half of a or half of b."
        },
        "recognition": {
          "label": "Using the common tangent at R",
          "task": "Explain why the line through R perpendicular to SRT touches both semicircles, and use it to find angle ARB."
        },
        "carelessness": {
          "label": "Adding the angles at P",
          "task": "For a point P inside triangle ARB, write angle APB as angle ARB plus angles PAR and PBR, and check the sum against the figure.",
          "card": "angle-chasing"
        },
        "timing": {
          "label": "Choosing the arcs",
          "task": "Before computing, label which arc is a and which is b, and check which arcs the angles at A and B cut off."
        },
        "connect": {
          "label": "I understood the steps but could not connect them.",
          "task": "Find the three angles of the dart APBR (at A, R and B) in terms of a and b, then use the angle sum."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "If you used the radii to A and B, the angles at A and B are right angles. Add the angles of the pentagon formed with the two centres to check a+b."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2022-pumac-division-a-algebra-5": {
    "practiceCard": "trig-substitution",
    "insight": "Each root pairs a variable with one minus another, which is how cos² and sin² pair. With x=cos²A and so on, the left side is a single cosine of A+B+C.",
    "check": "The maximum (2+√3)/4 needs z=0 and x=y=cos²(π/12): check that the original equation then reads −√((1−x)y)−√(x(1−y))=−1/2.",
    "diagnostic": {
      "question": "Which step in maximizing √(xy) needs practice?",
      "choices": {
        "concept": {
          "label": "Choosing the substitution",
          "task": "List the four products under the roots and match each factor with cos² or sin² of one angle.",
          "card": "trig-substitution"
        },
        "starting": {
          "label": "Using the interval [0,1]",
          "task": "Explain why every x in [0,1] equals cos²A for exactly one A in [0,π/2]."
        },
        "recognition": {
          "label": "Recognizing the cosine of a sum",
          "task": "Expand cos(A+B+C) with angle addition and compare it, term by term, with the left side.",
          "card": "angle-addition"
        },
        "carelessness": {
          "label": "Bounding cos A cos B",
          "task": "Write cos A cos B with product-to-sum and decide which angle sum makes it largest.",
          "card": "product-sum"
        },
        "timing": {
          "label": "Checking both cases",
          "task": "Solve cos(A+B+C)=−1/2 for A+B+C in [0,3π/2] and bound A+B in each case."
        },
        "connect": {
          "label": "I understood the steps but could not connect them.",
          "task": "Substitute, recognize cos(A+B+C), then turn the maximum of cos A cos B into a bound on A+B."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "If you tested symmetric points or used Lagrange multipliers, check that your maximum has z=0 and equals (2+√3)/4."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2022-bmt-geometry-5": {
    "practiceCard": "circle-basics",
    "insight": "Wheels that turn together make the same number of turns, so the distances they roll are in the ratio of their radii.",
    "check": "The front wheel rolls 9.5√1601 · 2π cm, which is 9.5√1601/30 turns, so 114√1601 degrees.",
    "diagnostic": {
      "question": "Which step in counting the front wheel's turns needs practice?",
      "choices": {
        "concept": {
          "label": "Relating distance rolled to turns",
          "task": "Write the distance a wheel of radius r rolls in one turn, and in n turns.",
          "card": "circle-basics"
        },
        "starting": {
          "label": "Using that the back wheels turn together",
          "task": "Explain why the two back wheels' traced circles have lengths in the ratio 10:9."
        },
        "recognition": {
          "label": "Finding the distance between contact points",
          "task": "Draw the axle with both wheel radii perpendicular to it and find the distance between the contact points.",
          "card": "pythagorean-theorem"
        },
        "carelessness": {
          "label": "Converting turns to degrees",
          "task": "Write the front wheel's turns as a fraction, then multiply by 360."
        },
        "timing": {
          "label": "Setting up the traced radii",
          "task": "Call the traced radii 10k and 9k and use their difference to find k."
        },
        "connect": {
          "label": "I understood the steps but could not connect them.",
          "task": "Find the ratio of the traced radii, then their difference, then the front radius, and only then count turns."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "If you used similar triangles to the centre of the circles, check that they give the same ratio 10:9 and the difference √1601."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2016-mbmt-upper-algebra-8": {
    "practiceCard": "functional-substitution",
    "insight": "Choose inputs that make one side simple: x=0 pins f(0), x=y=1 pins f(1), and y=1 turns the equation into a formula for f(x).",
    "check": "Put f(x)=kx back into f(x)f(y)−f(xy)=xy: it holds exactly when k²−k=1, so f(2016) takes both values 2016k.",
    "diagnostic": {
      "question": "Which step in finding M − m needs practice?",
      "choices": {
        "concept": {
          "label": "Choosing the substitutions",
          "task": "List what x=0, x=y=1 and y=1 each turn the equation into.",
          "card": "functional-substitution"
        },
        "starting": {
          "label": "Finding f(0)",
          "task": "Put x=0, factor f(0)(f(y)−1)=0, and explain why f(y)=1 for every y is impossible."
        },
        "recognition": {
          "label": "Getting a formula for f(x)",
          "task": "Put y=1 and solve (f(1)−1)f(x)=x for f(x); then use k²−k=1 to write 1/(k−1) as k."
        },
        "carelessness": {
          "label": "Writing the radical",
          "task": "Compute 2016k₁−2016k₂ for k=(1±√5)/2 and keep the factor 2016 outside the root."
        },
        "timing": {
          "label": "Checking both functions",
          "task": "Substitute f(x)=kx into the equation for each root k and confirm both work."
        },
        "connect": {
          "label": "I understood the steps but could not connect them.",
          "task": "Find f(0), then f(1), then f(x) in terms of f(1), then check, and only then compare the two values of f(2016)."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "If you guessed f(x)=kx, also prove that no other function works, starting from y=1."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2012-chmmc-fall-individual-6": {
    "practiceCard": "roots-unity-distance-product",
    "insight": "Place the points at the nth roots of unity. From one point the distances to the other n − 1 multiply to n, so the product over all pairs is (n^n)^(1/2) = n^(n/2).",
    "check": "Split by parity: n^(n/2) is an integer for every even n, and for odd n it is rational only when n is a perfect square. Count both kinds.",
    "diagnostic": {
      "question": "Which step in counting the values of n needs practice?",
      "choices": {
        "concept": {
          "label": "The product of distances from one vertex",
          "task": "Show that |1 − ω||1 − ω²|⋯|1 − ω^(n−1)| = n by evaluating (z^n − 1)/(z − 1) at z = 1, and check it for the square, n = 4.",
          "card": "roots-unity-distance-product"
        },
        "starting": {
          "label": "Placing the points as roots of unity",
          "task": "Write the n equally spaced points on the unit circle as complex numbers and say why rotating them does not change any distance."
        },
        "recognition": {
          "label": "Passing from one vertex to all pairs",
          "task": "Multiply the n vertex products together and explain why each pairwise distance appears exactly twice."
        },
        "carelessness": {
          "label": "Forgetting the even values of n",
          "task": "Decide whether 6^3 and 7^(7/2) are rational, then state the rule for even and for odd n."
        },
        "timing": {
          "label": "Counting the values in the range",
          "task": "Count the even n from 2 to 2013 and the odd squares in the same range, and add."
        },
        "connect": {
          "label": "I understood the steps but could not connect them.",
          "task": "Find the product for one vertex, square-root the product over all ordered pairs, then decide rationality by parity."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "If you multiplied chord lengths 2 sin(kπ/n) directly, compare your product with n^(n/2) for n = 3 and n = 4."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-girls-in-math-at-yale-individual-11": {
    "practiceCard": "terminating-decimals",
    "insight": "1/n terminates in base k exactly when every prime of n divides k, so f(k) is the product of p/(p − 1) over the primes p dividing k.",
    "check": "The sum over divisors of 10! factors prime by prime, (1 + 8·2)(1 + 4·3/2)(1 + 2·5/4)(1 + 7/6), but that product includes k = 1; the problem asks for k > 1, so subtract 1.",
    "diagnostic": {
      "question": "Which step in summing f(k) needs practice?",
      "choices": {
        "concept": {
          "label": "When 1/n terminates in base k",
          "task": "Decide whether 1/12 terminates in base 6 and in base 10, and state the rule in terms of the primes of n and k.",
          "card": "terminating-decimals"
        },
        "starting": {
          "label": "Writing f(k) as a product",
          "task": "Compute f(6) as (1 + 1/2 + 1/4 + ⋯)(1 + 1/3 + 1/9 + ⋯) and check that it equals 3."
        },
        "recognition": {
          "label": "Summing over divisors prime by prime",
          "task": "For k dividing 12 = 2²·3, list f(k) for all six divisors and check that the total is (1 + 2·2)(1 + 3/2)."
        },
        "carelessness": {
          "label": "Keeping the divisor k = 1",
          "task": "Redo the divisors of 12 with k > 1 only, and say which factor of the product produced the extra 1."
        },
        "timing": {
          "label": "Reducing the final fraction",
          "task": "Check that 10817/12 is in lowest terms before adding numerator and denominator."
        },
        "connect": {
          "label": "I understood the steps but could not connect them.",
          "task": "State the termination rule, turn f(k) into a product over primes, sum over divisors one prime at a time, then remove k = 1."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "If you grouped the divisors by their set of primes, check that the 2⁴ = 16 groups give the same total as the factored product."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2016-cmimc-algebra-8": {
    "practiceCard": "root-transformations",
    "insight": "A sum of 1/(r − a) over all the roots of P is read from the polynomial P(x + a), whose roots are r − a: minus its linear coefficient over its constant term. Partial fractions at a = i and a = −i turn 1/(r² + 1) into two such sums, and they are conjugates.",
    "check": "Multiply out (21 + 20i)(2 + 7i) with all four products: 42 + 147i + 40i − 140 = −98 + 187i. The imaginary part is 187.",
    "diagnostic": {
      "question": "Which step in finding the sum of 1/(r² + 1) needs practice?",
      "choices": {
        "concept": {
          "label": "Summing 1/(r − a) over the roots",
          "task": "Let P(x) = x² − 5x + 6. Write P(x + 1), and use its last two coefficients to find the sum of 1/(r − 1) over the roots r of P. Check it with r = 2 and r = 3.",
          "card": "root-transformations"
        },
        "starting": {
          "label": "Splitting 1/(r² + 1)",
          "task": "Find constants A and B with 1/(r² + 1) = A/(r − i) + B/(r + i).",
          "card": "partial-fractions"
        },
        "recognition": {
          "label": "Seeing that the two sums are conjugates",
          "task": "P has real coefficients. Explain why the sum of 1/(r + i) is the conjugate of the sum of 1/(r − i), and what their difference divided by 2i is."
        },
        "carelessness": {
          "label": "Powers of i, or the complex division",
          "task": "Compute i³, i¹⁹ and i²⁰, then P(i) and P′(i). Divide by multiplying above and below by the conjugate of the denominator, and write all four products."
        },
        "timing": {
          "label": "Expanding the whole polynomial P(x + i)",
          "task": "Only the constant term and the coefficient of x are needed. Write each as one line from the binomial theorem."
        },
        "connect": {
          "label": "I understood the steps but could not connect them.",
          "task": "Write the three steps in order: split the fraction, find one of the two sums from P(x + i), and take its imaginary part."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "If you built the polynomial with roots r² + 1, check that its last two coefficients have the ratio 187/53 up to sign."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2016-cmimc-number-theory-4": {
    "practiceCard": "multiplicative-functions",
    "insight": "R(n) and Q(n) are products over the primes of n, so compare the whole of R(n) with the whole of Q(n): an exponent e ≥ 2 adds the primes of e^e to R, and those can be supplied by any prime power in Q, not only by the prime that carries e.",
    "check": "Only n with a repeated prime can fail. Check 18 = 2·3²: R = 4 and Q = 2²·3³, so it works, although 4 does not divide 3³.",
    "diagnostic": {
      "question": "Which step in deciding when R(n) divides Q(n) needs practice?",
      "choices": {
        "concept": {
          "label": "Comparing two products prime by prime",
          "task": "For n = 50 = 2·5², write R(n) and Q(n) as products of prime powers and decide whether R(n) divides Q(n).",
          "card": "multiplicative-functions"
        },
        "starting": {
          "label": "Seeing which n can fail",
          "task": "Explain why R(n) = 1 when every exponent of n is 1, and list the n ≤ 70 with some exponent at least 2."
        },
        "recognition": {
          "label": "Matching each prime of R(n) with the same prime in Q(n)",
          "task": "For n = 54 = 2·3³, find v₃(R(n)) and v₃(Q(n)), then v₂ of each, and decide."
        },
        "carelessness": {
          "label": "Leaving out n = 1, or testing each prime on its own",
          "task": "Say what R(1) and Q(1) are, and why 4 ∤ 3³ does not stop 18 from working."
        },
        "timing": {
          "label": "Checking every n one at a time",
          "task": "Group the n ≤ 70 with a repeated prime by their exponent pattern (2², 3², 2³, …) and decide each group once."
        },
        "connect": {
          "label": "I understood the steps but could not connect them.",
          "task": "List the n ≤ 70 that have a repeated prime, compute R(n) and Q(n) for each, count the failures and subtract from 70."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "If you counted failures prime by prime, recheck 18, 50 and 54 with the whole products, and compare your count with 57."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2016-cmimc-number-theory-6": {
    "practiceCard": "crt",
    "insight": "Split 2016 = 2⁵·3²·7 by the Chinese remainder theorem. Modulo each prime power, a^m ≡ a for some m > 1 exactly when a is 0 or a unit there, so count those residues and multiply.",
    "check": "That count, 17·7·7 = 833, includes a = 0 and a = 1, which the problem excludes: 831.",
    "diagnostic": {
      "question": "Which step in counting the tasty residues needs practice?",
      "choices": {
        "concept": {
          "label": "Splitting a modulus into prime powers",
          "task": "Use the Chinese remainder theorem to explain why a residue modulo 72 is the same as a pair of residues modulo 8 and modulo 9.",
          "card": "crt"
        },
        "starting": {
          "label": "Seeing which residues modulo a prime power work",
          "task": "Modulo 8, list the a with a^m ≡ a for some m > 1. Explain why a = 2, 4 and 6 fail.",
          "card": "eulers-totient"
        },
        "recognition": {
          "label": "Counting the units modulo each prime power",
          "task": "Find φ(32), φ(9) and φ(7), and say why each unit works with m = 1 + φ.",
          "card": "eulers-totient"
        },
        "carelessness": {
          "label": "Keeping a = 0 and a = 1 in the count",
          "task": "Reread the range 1 < a < n and say which of the counted residues it leaves out."
        },
        "timing": {
          "label": "Checking residues one at a time",
          "task": "Do the count for n = 12 by the prime-power rule, then check it by listing all a from 2 to 11."
        },
        "connect": {
          "label": "I understood the steps but could not connect them.",
          "task": "Write the condition modulo 32, 9 and 7 separately, count the good residues for each, then multiply and remove a = 0 and a = 1."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "If you tested a directly, compare your count with (1 + φ(32))(1 + φ(9))(1 + φ(7)) and find which two residues differ."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2021-chmmc-individual-14": {
    "practiceCard": "eulers-criterion",
    "insight": "Double and complete the square: 2(2g(m) + 2021) = (2m + 1)² + 2021². So an odd n works exactly when x² ≡ −2021² (mod n) has a solution, and modulo a prime p not dividing 2021 that needs −1 to be a square, that is p ≡ 1 (mod 4).",
    "check": "2021 = 43·47, so 43 and 47 work too, though they are 3 more than a multiple of 4. Then count the odd n below 100 built from these primes: 17.",
    "diagnostic": {
      "question": "Which step in counting the g-friendly numbers needs practice?",
      "choices": {
        "concept": {
          "label": "Knowing when −1 is a square modulo p",
          "task": "Use Euler's criterion to decide whether −1 is a square modulo 13 and modulo 19, then find a square root of −1 modulo 13.",
          "card": "eulers-criterion"
        },
        "starting": {
          "label": "Turning 2g(m) + 2021 into a sum of two squares",
          "task": "Multiply 2m² + 2m + c by 2 and complete the square in 2m + 1. Do it for c = 3 and say which odd primes can divide the result.",
          "card": "completing-the-square"
        },
        "recognition": {
          "label": "Going from primes to all odd n",
          "task": "Explain why 25 and 65 work once 5 and 13 do, and why 3 can never be a factor."
        },
        "carelessness": {
          "label": "Forgetting the prime factors of 2021",
          "task": "Factor 2021 and check directly that 43 divides (2m + 1)² + 2021² when 43 divides 2m + 1."
        },
        "timing": {
          "label": "Listing the n below 100",
          "task": "List the primes below 100 that are one more than a multiple of 4, then the products of two of them below 100."
        },
        "connect": {
          "label": "I understood the steps but could not connect them.",
          "task": "Write the condition as x² ≡ −2021² (mod n), test it prime by prime, then combine the primes by the Chinese remainder theorem."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "If you tested n one at a time, check your list against the rule: every prime factor is 43, 47 or one more than a multiple of 4."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2020-columbus-state-tournament-39": {
    "practiceCard": "reduction-identities",
    "insight": "Rewrite cot 3x as tan(π/2 − 3x). Two tangents are equal exactly when their angles differ by a multiple of π, so x/2 = π/2 − 3x + kπ.",
    "check": "The candidates are x = (2k+1)π/7. Check each one in the original equation: at x = π both tan(x/2) and cot 3x are undefined, so it is not a solution.",
    "diagnostic": {
      "question": "Which step in counting the solutions needs practice?",
      "choices": {
        "concept": {
          "label": "Writing cotangent as a tangent",
          "task": "Write cot θ as a tangent of another angle, and check your formula at θ = π/6.",
          "card": "reduction-identities"
        },
        "starting": {
          "label": "Solving tan A = tan B",
          "task": "Find every solution of tan A = tan(π/5) and explain why the angles differ by a multiple of π, not 2π."
        },
        "recognition": {
          "label": "Turning the equation into one cosine",
          "task": "Cross-multiply to sin(x/2) sin 3x = cos(x/2) cos 3x and write the difference as a single cosine."
        },
        "carelessness": {
          "label": "Keeping a point where the equation is undefined",
          "task": "List the x in [0, 2π] where tan(x/2) or cot 3x is undefined, and remove any candidate on that list."
        },
        "timing": {
          "label": "Counting the values in the interval",
          "task": "Find every integer k with 0 ≤ (2k+1)π/7 ≤ 2π, and count them before checking the domain."
        },
        "connect": {
          "label": "I understood the steps but could not connect them.",
          "task": "Write the general solution first, list the candidates in [0, 2π], then test each candidate in the original equation."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "If you squared or multiplied through by a denominator, check every candidate in the original equation at the end."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2011-smt-geometry-10": {
    "practiceCard": "fermat-point",
    "insight": "The largest equilateral triangle around ABC is the Fermat sum read backward: its sides are perpendicular to the segments from the Fermat point F to A, B and C, so its height is FA + FB + FC.",
    "check": "With BC = 5, CA = 7, AB = 8, the angle at B is 60°, the area is 10√3 and (FA + FB + FC)² = 69 + 60 = 129. The side is (2/√3)√129 = 2√43, about 13.1.",
    "diagnostic": {
      "question": "Which step in finding the largest equilateral triangle needs practice?",
      "choices": {
        "concept": {
          "label": "The point that sees each side at 120°",
          "task": "For a triangle with all angles below 120°, prove that the point F seeing each side at 120° minimizes FA + FB + FC, and find that sum for sides 5, 7, 8.",
          "card": "fermat-point"
        },
        "starting": {
          "label": "Bounding the height",
          "task": "For a point F inside an equilateral triangle, show that its distances to the three sides add to the height, and that each distance is at most F's distance to the given point on that side."
        },
        "recognition": {
          "label": "Seeing each vertex angle as 60°",
          "task": "Each vertex of PQR sees a side of ABC at 60°. Draw the arc of points that see BC at 60° and say where P can be.",
          "card": "inscribed-angle-theorem"
        },
        "carelessness": {
          "label": "Computing the sum",
          "task": "Find the angle at B by the law of cosines, then the area, then (FA + FB + FC)² = (a² + b² + c²)/2 + 2√3·K.",
          "card": "law-of-cosines"
        },
        "timing": {
          "label": "Choosing the witness",
          "task": "Draw the lines through A, B, C perpendicular to FA, FB, FC and check that they form an equilateral triangle with A, B, C on its sides."
        },
        "connect": {
          "label": "I understood the steps but could not connect them.",
          "task": "Bound the height by FA + FB + FC, then build the triangle that attains it, then convert the height to a side."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "If you rotated the triangle PQR around ABC, write its side as a function of the angle and check that the maximum is 2√43."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2025-hmmt-february-geometry-10": {
    "practiceCard": "plane-cross-section",
    "insight": "A plane through the center of a box cuts a centrally symmetric hexagon. Moving the plane off center changes each pair of opposite sides by equal and opposite amounts, so the six sides give three shifts directly.",
    "check": "The sides pair as 45 + 55, 66 + 54 and 63 + 77, so the shifts are 5, 6, 7. Then the axis translations squared are 30, 19, 6, and 1/D² = 1/30 + 1/19 + 1/6 = 24/95: D = √(95/24), about 1.99.",
    "diagnostic": {
      "question": "Which step in finding the distance needs practice?",
      "choices": {
        "concept": {
          "label": "The centered hexagon",
          "task": "Show that a plane through the center of a box cuts it in a hexagon whose opposite sides are equal and parallel.",
          "card": "plane-cross-section"
        },
        "starting": {
          "label": "Reading the shifts from the sides",
          "task": "Translate the plane to the center and write the six sides as a − t_a, b + t_b, c − t_c, a + t_a, b − t_b, c + t_c. Find t_a, t_b, t_c from 45, 66, 63, 55, 54, 77."
        },
        "recognition": {
          "label": "One translation, three edge directions",
          "task": "A plane at distance D from a parallel plane is reached by moving D/|n_x| along the x-axis. Write the three axis moves for a unit normal n and check that 1/D² is the sum of their reciprocals squared.",
          "card": "point-plane-distance"
        },
        "carelessness": {
          "label": "Solving for the axis moves",
          "task": "From 25 = d_y² + d_z², 36 = d_z² + d_x², 49 = d_x² + d_y², find each square by adding two equations and subtracting the third.",
          "card": "pythagorean-theorem"
        },
        "timing": {
          "label": "Keeping the final form",
          "task": "The distance is the square root of 95/24, not 95/24 itself. Check it against the box with half-edges √600, √1900, √3000."
        },
        "connect": {
          "label": "I understood the steps but could not connect them.",
          "task": "Center the plane, read the three shifts, turn each shift into a pair of axis moves, then combine the axis moves into the distance."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "If you set up the box and plane in coordinates, solve for the plane's intercepts and confirm the distance √(95/24)."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-algebra-1": {
    "practiceCard": "linear-elimination",
    "insight": "Look for a combination of receipts that leaves one of each fruit.",
    "check": "Check the subtraction in cents so that the decimal point stays in place.",
    "diagnostic": {
      "question": "What made it hard to price the two fruits together?",
      "choices": {
        "concept": {
          "label": "Subtracting whole purchases",
          "task": "Write each receipt as an equation and subtract the item counts and the totals in the same order.",
          "card": "linear-elimination"
        },
        "starting": {
          "label": "Choosing a multiplier",
          "task": "List the fruit counts after doubling each receipt separately. Which pair of counts exceeds the other receipt by one in both columns?",
          "card": "linear-elimination"
        },
        "recognition": {
          "label": "Seeing the useful difference",
          "task": "Subtract the smaller receipt from the larger one. Compare what remains with the items you want."
        },
        "carelessness": {
          "label": "Working with prices",
          "task": "Repeat the subtraction using 880 and 1400 cents. Convert back to dollars only at the end."
        },
        "timing": {
          "label": "Solving both prices separately",
          "task": "Try to get the requested basket in one subtraction. Write just the fruit counts first."
        },
        "connect": {
          "label": "Changing the target basket",
          "task": "Find the price of two avocados and one pineapple from the same receipts."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Use your individual prices to reconstruct both receipts before adding them."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-algebra-2": {
    "practiceCard": "geometric-series",
    "insight": "The shared term c has two descriptions.",
    "check": "Check both triples in order, including the requirement that the terms increase.",
    "diagnostic": {
      "question": "Where did the two progressions become difficult to combine?",
      "choices": {
        "concept": {
          "label": "Using the common ratio",
          "task": "Equate the two successive ratios among the first three terms. Clear the denominators.",
          "card": "geometric-series"
        },
        "starting": {
          "label": "Writing the midpoint condition",
          "task": "In the last three terms, mark the term that is the average of its neighbors.",
          "card": "arithmetic-series"
        },
        "recognition": {
          "label": "Eliminating a shared term",
          "task": "Write c in terms of b two ways and set them equal. Which term can you remove without dividing by an unknown?"
        },
        "carelessness": {
          "label": "Selecting a root",
          "task": "Find both roots of the resulting quadratic and reconstruct c for each. Check all three inequalities.",
          "card": "quadratic-formula"
        },
        "timing": {
          "label": "Searching possible ratios",
          "task": "Start with b as the only unknown and replace c by the average of b and 24."
        },
        "connect": {
          "label": "Changing the endpoint",
          "task": "Keep the first term 8 and change the last to 48. Check whether an increasing sequence still exists."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Write down your four terms and compare the first two ratios and the last two differences."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-algebra-3": {
    "practiceCard": "vietas-general",
    "insight": "Adding the fractions turns the numerator into the sum of the pairwise products.",
    "check": "Check the sign of the constant in the expanded product of three monic linear factors.",
    "diagnostic": {
      "question": "Which part of the reciprocal sum slowed you down?",
      "choices": {
        "concept": {
          "label": "Reading the coefficients",
          "task": "Expand (x−r)(x−s)(x−t) just far enough to identify the linear and constant terms.",
          "card": "vietas-general"
        },
        "starting": {
          "label": "Combining the fractions",
          "task": "Use rst as the denominator. Write down which two factors remain above each fraction."
        },
        "recognition": {
          "label": "Choosing the symmetric sum",
          "task": "For each reciprocal write the product of the other two roots. Decide whether you need the sum of roots or the sum of pairs."
        },
        "carelessness": {
          "label": "Checking signs",
          "task": "Test your coefficient rule on roots 1, 2 and 3 by adding their reciprocals directly."
        },
        "timing": {
          "label": "Solving for all three roots",
          "task": "Cover the quadratic coefficient. Find the reciprocal sum using only the last two coefficients."
        },
        "connect": {
          "label": "Testing the role of zero",
          "task": "Change the constant term to zero and explain which part of the reciprocal calculation breaks."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Factor out the root 1 and use the sum and product of the other two roots to check your result."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-algebra-4": {
    "practiceCard": "fundamental-theorem-arithmetic",
    "insight": "The two factor magnitudes differ by twelve regardless of their common sign.",
    "check": "Changing the sign of m+1 preserves the square. Use that symmetry to check for a missing solution.",
    "diagnostic": {
      "question": "Which part of finding all integer pairs needs another try?",
      "choices": {
        "concept": {
          "label": "Proving the powers are forced",
          "task": "Factor the smaller power out of the difference of two powers of two. How many factors of two remain in the bracket?",
          "card": "exponent-tracking"
        },
        "starting": {
          "label": "Factoring the quadratic",
          "task": "Complete the square around m+1. Write the remaining difference of squares as a product.",
          "card": "difference-of-squares"
        },
        "recognition": {
          "label": "Recognizing a fixed gap",
          "task": "Write both factors on a number line for one large positive m and one large negative m. Compare their absolute differences."
        },
        "carelessness": {
          "label": "Recovering negative factors",
          "task": "Order both negative factors from smaller to larger and check their difference before solving for m."
        },
        "timing": {
          "label": "Trying many exponents",
          "task": "Start from the prime factorization of twelve. Extract the smaller power before looking for the larger one."
        },
        "connect": {
          "label": "Changing the gap",
          "task": "Find all positive powers of two that differ by 24. Compare their exponents with the original pair."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Prove that no larger power can work and substitute each proposed pair in the original equation."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-algebra-5": {
    "practiceCard": "geometric-series",
    "insight": "Use the given equality to write the initial value as a power of the ratio.",
    "check": "For ratios between zero and one, positive exponents give values below one.",
    "diagnostic": {
      "question": "Where did the first index below one become difficult to locate?",
      "choices": {
        "concept": {
          "label": "Cubing a whole term",
          "task": "Cube both the leading factor and the power of the ratio. Divide by the smaller indexed term.",
          "card": "exponent-laws"
        },
        "starting": {
          "label": "Indexing the terms",
          "task": "Write the first three terms starting with A. Count the ratio factors needed for terms 34 and 1357.",
          "card": "geometric-series"
        },
        "recognition": {
          "label": "Removing the initial value",
          "task": "Isolate the square of the initial term as a power of r. Explain why only the positive square root works."
        },
        "carelessness": {
          "label": "Direction of the inequality",
          "task": "Use a ratio of one quarter and test exponents −1/2 and 1/2. Apply the same comparison to consecutive indices."
        },
        "timing": {
          "label": "Working with large powers",
          "task": "Use a table of exponents. Write the indices of the two terms first, then cube by tripling the exponent."
        },
        "connect": {
          "label": "Checking an exact crossing",
          "task": "Try a sequence starting at 8 with ratio one half. Which index first gives a term strictly below one?"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Take logarithms of all terms and check where the resulting arithmetic sequence crosses zero."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-algebra-6": {
    "practiceCard": "square-of-sum",
    "insight": "Squaring the total counts both orders of each pair.",
    "check": "Flipping one sign changes the total by two. Check that your chosen total can actually occur.",
    "diagnostic": {
      "question": "Which step in minimizing the positive pair sum was difficult?",
      "choices": {
        "concept": {
          "label": "Expanding the square",
          "task": "Expand a sum of three signs squared. Mark the diagonal terms and pair the remaining products.",
          "card": "square-of-sum"
        },
        "starting": {
          "label": "Finding the first positive value",
          "task": "List the possible totals for six signs. Use their spacing to choose a magnitude just above the square root of 2018."
        },
        "recognition": {
          "label": "Choosing a useful total",
          "task": "Compare the number of terms in a fully expanded square with the number of pairs having i less than j."
        },
        "carelessness": {
          "label": "Showing the value occurs",
          "task": "Solve for the two counts of signs using their sum and difference. Recompute the pair sum from those counts."
        },
        "timing": {
          "label": "Enumerating sign patterns",
          "task": "Group all sign assignments by their number of plus signs. Which two neighboring even totals bracket the threshold?"
        },
        "connect": {
          "label": "Testing parity",
          "task": "Repeat the problem with nine signs. Pay attention to the choice giving a pair sum of zero."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Count pairs of equal signs and pairs of opposite signs separately. Express their difference using the number of plus signs."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-algebra-9": {
    "practiceCard": "system-as-polynomial-product",
    "insight": "Read the five equations as the successive coefficients of a single product.",
    "check": "Each copy of a linear factor placed in the quadratic must be removed from the cubic.",
    "diagnostic": {
      "question": "Which step in reconstructing the polynomial product needs practice?",
      "choices": {
        "concept": {
          "label": "Finding repeated factors",
          "task": "Evaluate the quintic at −2 and −3. After each exact division, test the same root again.",
          "card": "factor-remainder-theorem"
        },
        "starting": {
          "label": "Recognizing the product",
          "task": "Start with the constant ce and the next coefficient cd+be. Build the two factors from their lowest powers upward.",
          "card": "system-as-polynomial-product"
        },
        "recognition": {
          "label": "Accounting for multiplicities",
          "task": "Lay out five cards marked with the five roots. Which different pairs can you put into a monic quadratic?"
        },
        "carelessness": {
          "label": "Reading b and d",
          "task": "Make one row for each possible quadratic. Track the coefficient of x in each factor, then add the two entries.",
          "card": "comparing-coefficients"
        },
        "timing": {
          "label": "Searching five integers",
          "task": "Read the equations in descending powers and write the entire quintic before trying any constants."
        },
        "connect": {
          "label": "Checking uniqueness",
          "task": "For each possible quadratic ask whether two different monic cubics could give the same product. Justify your answer."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "If you enumerated divisors of 72, show that every remaining choice solves all five equations and that the list is exhaustive."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-algebra-10": {
    "practiceCard": "root-transformations",
    "insight": "Make each requested fraction a root of a new polynomial.",
    "check": "Only the two highest coefficients matter for the sum. The constant in the original polynomial contributes to the leading one.",
    "diagnostic": {
      "question": "Which part of transforming the roots needs practice?",
      "choices": {
        "concept": {
          "label": "Finding the next coefficient",
          "task": "Expand only the constant and linear terms in (1−t) to powers 2, 3 and 4. Generalize the pattern.",
          "card": "binomial-theorem"
        },
        "starting": {
          "label": "Inverting the substitution",
          "task": "Solve y=1/(1−x) for x. Check why substituting x=1 into the original polynomial matters.",
          "card": "root-transformations"
        },
        "recognition": {
          "label": "Reading off the leading term",
          "task": "Explain why the leading coefficient of the transformed polynomial is the original polynomial evaluated at one."
        },
        "carelessness": {
          "label": "Taking the coefficient ratio",
          "task": "Use a quadratic with a leading coefficient other than one to check the sign and denominator in the root sum.",
          "card": "vietas-general"
        },
        "timing": {
          "label": "Expanding too many terms",
          "task": "For a ninth power retain only the terms contributing to the two highest degrees. Apply the same shortcut to every power."
        },
        "connect": {
          "label": "Testing a smaller polynomial",
          "task": "Try the transformation on a quadratic with roots two and four. Compare with the sum of the two fractions computed directly."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Compare the linear and constant coefficients of P(1+t) by expanding its factored form."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-discrete-1": {
    "practiceCard": "casework-method",
    "insight": "Group arrangements by their first digit.",
    "check": "In the group beginning with two, compare the smallest possible suffix with 018.",
    "diagnostic": {
      "question": "What was tricky about counting the numbers above 2018?",
      "choices": {
        "concept": {
          "label": "Allowing a leading zero",
          "task": "Arrange 0, 1 and 2 in every order. Keep the strings starting with zero, then repeat the count with four digits.",
          "card": "permutations-combinations"
        },
        "starting": {
          "label": "Separating the cases",
          "task": "Make four groups by thousands digit. Which group needs a second comparison?",
          "card": "casework-method"
        },
        "recognition": {
          "label": "Ordering the suffixes",
          "task": "Put the three digits after the leading 2 in ascending order. How many rearrangements can make that suffix smaller?"
        },
        "carelessness": {
          "label": "Checking the strict inequality",
          "task": "List the six strings beginning with 2. Cross out any that equal or fall below the threshold.",
          "card": "basic-probability"
        },
        "timing": {
          "label": "Listing every arrangement",
          "task": "Count an entire block at once when the first digit alone settles the comparison."
        },
        "connect": {
          "label": "Changing the threshold",
          "task": "Use the same four digits and ask for numbers above 2081. Which block needs recounting?"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Count the strings at most 2018 instead, including equality, then subtract from the full sample space."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-discrete-2": {
    "practiceCard": "digit-sum-carries",
    "insight": "Only a trailing run of nines propagates the carry.",
    "check": "Check that the example attaining the bound has digit sum 2018 before the addition.",
    "diagnostic": {
      "question": "Which part of the carry argument was difficult?",
      "choices": {
        "concept": {
          "label": "Tracking a carry",
          "task": "Compare 2999 and 9929 after adding one. Mark exactly which digits change.",
          "card": "digit-sum-carries"
        },
        "starting": {
          "label": "Bounding the run",
          "task": "Divide the digit sum by nine. Decide how many whole nines you can put at the end."
        },
        "recognition": {
          "label": "Finding which nines matter",
          "task": "Compare 929 and 299. They have the same digit sum. Which gives a smaller digit sum after adding one?"
        },
        "carelessness": {
          "label": "Attaining the bound",
          "task": "Place the remainder in front of the nines. Check both digit sums before claiming a minimum."
        },
        "timing": {
          "label": "Writing hundreds of digits",
          "task": "Represent the trailing run by its length. Express the change in digit sum using only that length."
        },
        "connect": {
          "label": "Testing a multiple of nine",
          "task": "Try a starting digit sum of 27. Explain how a new leading digit can appear."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Use congruence modulo nine for a lower bound and construct an integer that reaches it."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-discrete-3": {
    "practiceCard": "arithmetic-series",
    "insight": "Add the weights of the odd faces before dividing by the total weight.",
    "check": "An odd last face would make the odd probability greater than half.",
    "diagnostic": {
      "question": "Where did the weighted die calculation get difficult?",
      "choices": {
        "concept": {
          "label": "Turning likelihoods into weights",
          "task": "Write the probabilities of faces 1 through 4 in terms of the probability of 1. Normalize their sum.",
          "card": "basic-probability"
        },
        "starting": {
          "label": "Deciding the parity of n",
          "task": "Pair each even face with the odd face just above it when n is odd. Which side has more weight?",
          "card": "casework-method"
        },
        "recognition": {
          "label": "Comparing with one half",
          "task": "For six and seven faces, compare total odd and even weights without dividing by the grand total."
        },
        "carelessness": {
          "label": "Summing the odd weights",
          "task": "Write the first m odd weights as an arithmetic sequence. Check the formula on three terms.",
          "card": "arithmetic-series"
        },
        "timing": {
          "label": "Adding each face separately",
          "task": "Write the odd total as a square. Cancel the common factor before solving for the face count."
        },
        "connect": {
          "label": "Changing the target probability",
          "task": "Can this weighting give exactly one half on any finite die? Check both parities."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Compare the sums of odd and even weights directly using the ratio 17 to 18."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-discrete-4": {
    "practiceCard": "fundamental-theorem-arithmetic",
    "insight": "The unchanged factor determines which primes must have odd exponents in the replacement.",
    "check": "Compare digits in the same positions. The changed product must be a square, even if neither factor is one.",
    "diagnostic": {
      "question": "What made it hard to find the one-digit change?",
      "choices": {
        "concept": {
          "label": "Identifying the required primes",
          "task": "Factor 605. Remove pairs of equal primes and identify the factor still needed for a square.",
          "card": "fundamental-theorem-arithmetic"
        },
        "starting": {
          "label": "Deciding which number to change",
          "task": "Hold 435 fixed. List its square multiples below 1000 and compare each with 605.",
          "card": "organized-listing"
        },
        "recognition": {
          "label": "Filtering square multiples",
          "task": "Keep 605 unchanged and factor it. Determine what form the other factor must take without testing any products."
        },
        "carelessness": {
          "label": "Checking one changed digit",
          "task": "Write the candidate factors in three columns. Reject any row that changes two positions and square your proposed N."
        },
        "timing": {
          "label": "Testing every replacement",
          "task": "Bound the multiplier using the largest three-digit number. Test the shorter list against the digit condition."
        },
        "connect": {
          "label": "Checking the square root",
          "task": "Recover the square root by halving exponents in the product factorization. Compare with direct multiplication."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Try every possible position for the edit. For each resulting product compare it with the squares bracketing it."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-discrete-5": {
    "practiceCard": "base-conversion",
    "insight": "Track deleted binary positions and cleared ones separately.",
    "check": "The leading one is never cleared. Count terms by adding one to the number of moves.",
    "diagnostic": {
      "question": "Which part of counting the binary steps needs practice?",
      "choices": {
        "concept": {
          "label": "Reading the two moves",
          "task": "Write the sequence starting at 13 in binary. Circle the digit affected by each move.",
          "card": "base-conversion"
        },
        "starting": {
          "label": "Counting the initial ones",
          "task": "Write 2⁸−14 as 255−13 in eight bits. Explain why subtracting from all ones requires no borrowing."
        },
        "recognition": {
          "label": "Seeing the complement",
          "task": "Compare the binary forms of 31 and 31 minus 9. Which positions in the second number become zero?"
        },
        "carelessness": {
          "label": "Counting terms versus moves",
          "task": "Check your rule on 1, 4 and 7. Count the starting term once and stop as soon as you reach 1."
        },
        "timing": {
          "label": "Simulating thousands of steps",
          "task": "Predict the count for one less than a power of two using only the bit length. Modify the count for the missing ones."
        },
        "connect": {
          "label": "Comparing neighboring starts",
          "task": "Compare the sequence lengths from 31 and 32. Explain why the larger starting value can finish sooner."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Group the sequence by bit length. Count the extra step at each length that begins with an odd number."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-discrete-6": {
    "practiceCard": "grid-path-fill",
    "insight": "Count ways to reach a total by its possible last steps.",
    "check": "At the first shared multiple, even the smaller count is already above the threshold.",
    "diagnostic": {
      "question": "Where did the jellybean path count go off track?",
      "choices": {
        "concept": {
          "label": "Combining earlier counts",
          "task": "List every total below 110 that can reach 110 in one step. Add its path count, including the empty path at zero.",
          "card": "recursive-counting"
        },
        "starting": {
          "label": "Drawing the legal jumps",
          "task": "From 70 draw the three outgoing arrows. Check each target against the next strictly larger multiple.",
          "card": "grid-path-fill"
        },
        "recognition": {
          "label": "Transferring the recurrence",
          "task": "Try jumps to the next multiple of two or three. Count paths to six with and without identifying identical jumps."
        },
        "carelessness": {
          "label": "Handling a shared target",
          "task": "At 180 compare the next multiples of 30 and 70. Recheck the threshold counting that destination just once."
        },
        "timing": {
          "label": "Redrawing whole paths",
          "task": "Keep one running count per reachable total and pass it forward. Stop as soon as a finalized count exceeds the threshold."
        },
        "connect": {
          "label": "Changing the threshold",
          "task": "Use your table to find the first total with strictly more than 31 paths. Explain why equality does not suffice."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "List the reachable totals in increasing order and check that every earlier total stays at or below the threshold."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-discrete-7": {
    "practiceCard": "symmetry-probability",
    "insight": "A subset can be reconstructed from the gaps around its marked positions.",
    "check": "Zero gaps count, and the first marked position is one beyond the initial gap.",
    "diagnostic": {
      "question": "Which step in averaging the minimum was difficult?",
      "choices": {
        "concept": {
          "label": "Justifying equal means",
          "task": "Swap the initial and final gaps in a gap list. Explain how to recover a unique subset and undo the swap.",
          "card": "symmetry-probability"
        },
        "starting": {
          "label": "Choosing the gaps",
          "task": "Mark two positions in a row of five. Record the numbers of unmarked positions before, between and after them."
        },
        "recognition": {
          "label": "Using the total gap length",
          "task": "Count the unchosen positions and the gaps separately. Explain why the mean of one gap is their quotient."
        },
        "carelessness": {
          "label": "Converting the mean to a position",
          "task": "Check a subset containing 1. What is the gap before its first mark, and how does that differ from its minimum?",
          "card": "expected-value"
        },
        "timing": {
          "label": "Summing over all minima",
          "task": "Try replacing the weighted binomial sum with one symmetric list of gaps. Identify its total and its length."
        },
        "connect": {
          "label": "Reversing the order",
          "task": "Reflect each selected position about the midpoint of the row. Use the expected minimum to predict the expected maximum."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Count subsets with minimum at least j and sum those probabilities over all possible j."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-discrete-8": {
    "practiceCard": "difference-of-squares-rep",
    "insight": "Both factors must have the same parity. Divide both by two in the even case.",
    "check": "A square's central factor pair gives b equal to zero. Exclude it before comparing with twelve.",
    "diagnostic": {
      "question": "Which step in proving the least possible difference of squares needs work?",
      "choices": {
        "concept": {
          "label": "Translating factor pairs",
          "task": "From factors u and v reconstruct a and b. Test an equal pair, a mixed-parity pair and an unequal even pair.",
          "card": "difference-of-squares-rep"
        },
        "starting": {
          "label": "Counting enough pairs",
          "task": "Compare the counts for 24 and 25 divisors. Explain why both give twelve unequal pairs.",
          "card": "number-of-divisors"
        },
        "recognition": {
          "label": "Minimizing over prime powers",
          "task": "For three primes, fix the two smaller exponents at 2 and 1. Find the least allowed largest exponent and compare with the other patterns."
        },
        "carelessness": {
          "label": "Excluding the middle divisor",
          "task": "Write all factor pairs of 36 and mark the pair giving b equal to zero. Check how your formula treats it."
        },
        "timing": {
          "label": "Scanning possible differences",
          "task": "Sort the prime exponents from largest to smallest. Stop a branch when even its smallest possible product exceeds your candidate."
        },
        "connect": {
          "label": "Justifying the exponent order",
          "task": "For two primes with the larger exponent on the larger prime, swap the exponents. Compare both the product and the divisor count."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check your candidate by listing the valid factor pairs. Then explain how your method excludes every smaller odd number and multiple of four."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-discrete-9": {
    "practiceCard": "primitive-roots",
    "insight": "Reorder the nonzero residues as powers of a single generator.",
    "check": "Separate ratio one before dividing by the denominator of the geometric sum.",
    "diagnostic": {
      "question": "Where did the modular power sum become difficult?",
      "choices": {
        "concept": {
          "label": "Reordering the bases",
          "task": "List powers of 3 modulo 7 starting at exponent zero. Check that each nonzero residue occurs exactly once before repetition.",
          "card": "primitive-roots"
        },
        "starting": {
          "label": "Separating the exceptional exponents",
          "task": "Sum six powers of a ratio modulo 7. Compare the calculation for ratios 1 and 2.",
          "card": "geometric-series"
        },
        "recognition": {
          "label": "Finding the cancellation",
          "task": "Multiply every nonzero residue by a primitive root. How does that permutation change the sum of kth powers?"
        },
        "carelessness": {
          "label": "Counting full periods",
          "task": "Write the upper exponent as a multiple of 1008 plus a remainder. Check whether the k sum includes zero.",
          "card": "fermats-little-theorem"
        },
        "timing": {
          "label": "Looping over exponents",
          "task": "Group the exponents by their remainder modulo 1008. Identify the only group that can contribute."
        },
        "connect": {
          "label": "Changing the endpoint",
          "task": "Extend the outer sum to the next multiple of 1008. Predict exactly how the residue changes."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Sum over exponents first, separating base 1. Compare your method on a small prime with a direct table."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-discrete-10": {
    "practiceCard": "states-recursion-prob",
    "insight": "A head resets the last-flip condition. Two tails end play after just one halving.",
    "check": "Test the payout rule on THTT before writing an expectation equation.",
    "diagnostic": {
      "question": "Which part of the stopping game was hard to model?",
      "choices": {
        "concept": {
          "label": "Weighting the branches",
          "task": "Write the probabilities of H, TH and TT and the balance on each branch starting from x.",
          "card": "total-expectation"
        },
        "starting": {
          "label": "Choosing restart states",
          "task": "Draw branches until the first head or two tails. Mark which branches can start the game afresh.",
          "card": "states-recursion-prob"
        },
        "recognition": {
          "label": "Justifying a linear expression",
          "task": "Track the starting balance through HTH and through TT. Separate the surviving fraction of x from the added money."
        },
        "carelessness": {
          "label": "Checking the last tail",
          "task": "Track four dollars through TT and through THTT. Mark the flip at which the balance stops changing."
        },
        "timing": {
          "label": "Enumerating long flip histories",
          "task": "Stop your tree at the first head or the second consecutive tail. Replace each fresh start by a new value of F."
        },
        "connect": {
          "label": "Separating gains from initial money",
          "task": "Play the same flips from balances two dollars apart. What happens to the difference after each effective halving?"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Use two expectation functions according to the last flip. Check that a tail after a tail returns the current balance unchanged."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-geometry-1": {
    "practiceCard": "pythagorean-theorem",
    "insight": "Join the center to one of the two corners on the arc.",
    "check": "The horizontal leg is half the side. The final length is twice the radius.",
    "diagnostic": {
      "question": "Which length in the semicircle was hard to identify?",
      "choices": {
        "concept": {
          "label": "Choosing the two legs",
          "task": "Mark the horizontal and vertical moves from the center to a top corner. Square each separately.",
          "card": "pythagorean-theorem"
        },
        "starting": {
          "label": "Locating the center",
          "task": "Draw the perpendicular bisector of the upper side and explain why it passes through the circle center.",
          "card": "perpendicular-bisector-locus"
        },
        "recognition": {
          "label": "Distinguishing a diagonal from a radius",
          "task": "Draw a square diagonal and the segment from the circle center to a top corner. Compare their horizontal components."
        },
        "carelessness": {
          "label": "Converting to a diameter",
          "task": "If the squared radius is five, find the squared diameter before taking the square root."
        },
        "timing": {
          "label": "Introducing unnecessary variables",
          "task": "Mark the square's vertical axis of symmetry. Find both legs of the radius triangle before using any equations."
        },
        "connect": {
          "label": "Scaling the square",
          "task": "Double the side and predict the new diameter. Check that your formula scales by the same factor."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Place the diameter on a number line. Verify that both upper corners are the same distance from your proposed center."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-geometry-2": {
    "practiceCard": "reflect-across-the-line",
    "insight": "Reflect one endpoint so the two equal angles make a straight path.",
    "check": "After reflection the endpoints lie on opposite sides of the mirror.",
    "diagnostic": {
      "question": "Which part of straightening the broken path needs practice?",
      "choices": {
        "concept": {
          "label": "Finding the total width",
          "task": "Measure from the reflected endpoint to BC and then out to D. Use that width with the length of BC.",
          "card": "pythagorean-theorem"
        },
        "starting": {
          "label": "Choosing the mirror",
          "task": "Draw the image of A in BC and mark the length that is preserved because M lies on BC.",
          "card": "reflect-across-the-line"
        },
        "recognition": {
          "label": "Proving collinearity",
          "task": "Use the given angle equality to compare the two rays through M with the opposite rays MB and MC."
        },
        "carelessness": {
          "label": "Adding the offsets",
          "task": "Place the mirror on a vertical coordinate axis. Give the two endpoints signed horizontal coordinates and subtract."
        },
        "timing": {
          "label": "Solving for the bounce point",
          "task": "Reflect the endpoint first and find the whole straight segment without locating M."
        },
        "connect": {
          "label": "Moving the sides",
          "task": "Try parallel sides of lengths five and seven with separation five. Use the reflected segment to find the new total."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Use the two similar right triangles to split BC in a ratio. Add the two hypotenuses and compare."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-geometry-3": {
    "practiceCard": "triangle-congruence",
    "insight": "The two bisected angles share a side, so one triangle supplies all the data for the other.",
    "check": "The given angle lies between AC and CD. Match CD with its corresponding side first.",
    "diagnostic": {
      "question": "Which part of finding the kite area needs another look?",
      "choices": {
        "concept": {
          "label": "Matching the two triangles",
          "task": "Mark both pairs of equal angles and the side between them. Write the triangle names in corresponding order.",
          "card": "triangle-congruence"
        },
        "starting": {
          "label": "Using the included angle",
          "task": "Identify the two sides that enclose 75 degrees. Compute just one triangle's area before doubling it.",
          "card": "trig-area"
        },
        "recognition": {
          "label": "Choosing the diagonal",
          "task": "Compare the data available on each side of AD. Which two angles and one side can be matched without calculation?"
        },
        "carelessness": {
          "label": "Evaluating the sine",
          "task": "Expand the sine of 45 degrees plus 30 degrees and check that its value is between the sine of 60 degrees and one.",
          "card": "angle-addition"
        },
        "timing": {
          "label": "Solving for extra sides",
          "task": "Locate a triangle with two known sides after congruence. Compute its area without finding AD."
        },
        "connect": {
          "label": "Changing the included angle",
          "task": "Keep the same two adjacent side lengths in one triangle and change 75 degrees to 105 degrees. Compare the areas."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "If you split along the other diagonal, prove the diagonals are perpendicular and show how you found their lengths."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-geometry-6": {
    "practiceCard": "angle-chasing",
    "insight": "Reflection relates the angle at B to the one made by the parallel lines.",
    "check": "The angle between BC and BE includes two copies of the base angle.",
    "diagnostic": {
      "question": "Where did the reflection argument become difficult?",
      "choices": {
        "concept": {
          "label": "Splitting the base",
          "task": "Write BD divided by DC using the sides through A. Then use reflection to find BE.",
          "card": "angle-bisector-theorem"
        },
        "starting": {
          "label": "Finding equal angles",
          "task": "Mark the two angles at B on either side of BA. Transfer the angle involving BE to A using parallel lines.",
          "card": "angle-chasing"
        },
        "recognition": {
          "label": "Recognizing an isosceles triangle",
          "task": "After marking two equal angles, trace the sides opposite them. Which unknown length now equals six?"
        },
        "carelessness": {
          "label": "Choosing the cosine",
          "task": "Sketch triangle CBE and decide whether its angle at B is acute or obtuse. Check the sign of your double-angle cosine.",
          "card": "double-angle"
        },
        "timing": {
          "label": "Finding an angle numerically",
          "task": "Drop the altitude to the base and find a cosine directly from lengths. Use it without computing the angle in degrees."
        },
        "connect": {
          "label": "Checking a second route",
          "task": "Place AB horizontally. Express D as a fraction of the way from B to C and change just its vertical coordinate."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Use coordinates with AB horizontal. Check that reflecting your D across that axis really gives a line BE parallel to AC."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-geometry-7": {
    "practiceCard": "regular-octahedron",
    "insight": "The six vertices make a solid with eight triangular faces. Look for a square through four of the vertices.",
    "check": "A sloping unit edge joins the apex to a corner. The vertical height is shorter.",
    "diagnostic": {
      "question": "What made the octahedron volume difficult?",
      "choices": {
        "concept": {
          "label": "Finding the perpendicular height",
          "task": "Draw the triangular section through the apex, square center and one corner. Label half the square diagonal.",
          "card": "pythagorean-theorem"
        },
        "starting": {
          "label": "Recognizing the solid",
          "task": "Choose one vertex, list its four neighbors and trace the four edges between those neighbors.",
          "card": "regular-octahedron"
        },
        "recognition": {
          "label": "Finding a square section",
          "task": "Pick two opposite vertices. Show that the four others lie in the perpendicular bisector plane and form an equilateral cyclic quadrilateral."
        },
        "carelessness": {
          "label": "Combining the two volumes",
          "task": "Compute the volume of one square pyramid using its vertical height. Check how many copies fill the solid.",
          "card": "prism-pyramid-volumes"
        },
        "timing": {
          "label": "Computing individual face volumes",
          "task": "Replace eight small tetrahedra with two pyramids. Identify the common base and find just one height."
        },
        "connect": {
          "label": "Scaling the solid",
          "task": "Double every edge. Compare how the base area, pyramid height and volume change."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "If you used the projected hexagon, distinguish the projected side length from an actual unit edge and check your slice areas."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-geometry-8": {
    "practiceCard": "reflect-across-the-line",
    "insight": "Reflect the right-angle vertex across each angle bisector. The circle center lies on both mirrors.",
    "check": "Measure both images from A to distinguish P from Q before taking their separation.",
    "diagnostic": {
      "question": "Which part of the two reflections needs practice?",
      "choices": {
        "concept": {
          "label": "Finding the parallel sides",
          "task": "Use each angle bisector to find the piece adjacent to C. Reflect each piece and mark its right angle on AB.",
          "card": "angle-bisector-theorem"
        },
        "starting": {
          "label": "Locating the images",
          "task": "Reflect C across AD. Explain why both A and I stay fixed and which line contains the image.",
          "card": "reflect-across-the-line"
        },
        "recognition": {
          "label": "Recognizing the trapezoid",
          "task": "Reflect the right angle at C in each bisector. Which two new segments are both perpendicular to AB?"
        },
        "carelessness": {
          "label": "Ordering the chord endpoints",
          "task": "Draw AB as a segment of length 20. Mark one point 12 from A and the other 16 from B."
        },
        "timing": {
          "label": "Solving two circle intersections",
          "task": "Mark the two distances that reflection preserves along AB. Use those instead of solving a quadratic for the chord endpoints."
        },
        "connect": {
          "label": "Checking the shape",
          "task": "Use the two parallel side lengths and their separation to decompose the trapezoid into a rectangle and a triangle."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Set the legs on coordinate axes. Verify each endpoint against both the hypotenuse equation and the circle equation."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-geometry-9": {
    "practiceCard": "angle-bisector-theorem",
    "insight": "Use the same angle bisector in the small triangle ABE and the larger triangle ABD.",
    "check": "The area you want is the part of ADX left after removing AEY.",
    "diagnostic": {
      "question": "Which area comparison was hardest to see?",
      "choices": {
        "concept": {
          "label": "Using the correct side ratios",
          "task": "Set AB to two units. Find AD and AE, then label the splits on BE and BD separately.",
          "card": "angle-bisector-theorem"
        },
        "starting": {
          "label": "Finding the bisector",
          "task": "Identify the chords subtending angles BAC and CAD. Explain how their equality places Y on another angle bisector.",
          "card": "inscribed-angle-theorem"
        },
        "recognition": {
          "label": "Choosing the whole triangle",
          "task": "Work backward from the requested quadrilateral. Which larger triangle contains it along with exactly one small triangle?"
        },
        "carelessness": {
          "label": "Choosing the area to remove",
          "task": "Shade ADX, then shade DEYX in a different color. Name the triangle left over and identify its base.",
          "card": "cevian-area-ratio"
        },
        "timing": {
          "label": "Solving simultaneous area equations",
          "task": "Compute the area of ABE first. Scale it to ABD in one step before splitting along AX."
        },
        "connect": {
          "label": "Testing area scaling",
          "task": "If the given area doubles with all side ratios fixed, say which pieces double and why."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Compute all four pieces inside ABD and verify that the two different partitions give the same total area."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-geometry-10": {
    "practiceCard": "homothety-monge",
    "insight": "Use the kite's area to find the smaller radius, then scale the two circles from C.",
    "check": "On the shared secant, the two intersections with the smaller circle are at different distances from C.",
    "diagnostic": {
      "question": "Which link between the two circles needs work?",
      "choices": {
        "concept": {
          "label": "Matching the intersections",
          "task": "Draw two scaled copies of the same secant through C. Order the near and far intersections and mark the one that occurs twice.",
          "card": "homothety-monge"
        },
        "starting": {
          "label": "Finding the inner radius",
          "task": "Split the kite along CI for its area. Then connect the small center to all vertices and sum the four base times height contributions.",
          "card": "inradius-area"
        },
        "recognition": {
          "label": "Using the tangent length",
          "task": "Scale the tangent from C to the larger circle. Write the product of the two distances from C on the smaller secant.",
          "card": "power-of-a-point"
        },
        "carelessness": {
          "label": "Checking the direction of scaling",
          "task": "Label the near and far points on each circle. Verify that the smaller circle's far point coincides with the larger circle's near point."
        },
        "timing": {
          "label": "Solving for the chord coordinates",
          "task": "Use the ratio of radii to write both secant distances as multiples of one unknown. Apply the tangent product once."
        },
        "connect": {
          "label": "Verifying the smaller radius",
          "task": "Use the two right triangles at the smaller circle's tangencies to confirm the radius found from area."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Put CI on an axis. Subtract the circle equations to locate the common chord and check your secant length."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-general-1": {
    "practiceCard": "work-rates",
    "insight": "Both people keep working while the backlog shrinks.",
    "check": "Use different elapsed times for the writer and the solver.",
    "diagnostic": {
      "question": "Which part of the catch-up calculation needs another try?",
      "choices": {
        "concept": {
          "label": "Finding the net rate",
          "task": "Start with twelve unsolved problems. Add one hour of writing and remove one hour of solving.",
          "card": "work-rates"
        },
        "starting": {
          "label": "Counting the head start",
          "task": "Draw a timeline and mark the number of problems already written when Elizabeth starts."
        },
        "recognition": {
          "label": "Distinguishing backlog from output",
          "task": "At the moment solving starts, compare the number waiting with the additional number written in the next hour."
        },
        "carelessness": {
          "label": "Reporting a total",
          "task": "Multiply each person's own hours by their rate. Check that the two totals agree."
        },
        "timing": {
          "label": "Building a long time table",
          "task": "Find the backlog after just one hour of solving. Use its change to jump directly to the finish."
        },
        "connect": {
          "label": "Changing the head start",
          "task": "Double the head start and predict the effect on the total solved. Check with the net rate."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Write a formula for each person's total after t hours of solving and equate the totals."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-general-2": {
    "practiceCard": "inclusion-exclusion",
    "insight": "A duck with two red features is outside both blue groups.",
    "check": "A duck with two blue features appears in both blue counts.",
    "diagnostic": {
      "question": "What made the two-color count confusing?",
      "choices": {
        "concept": {
          "label": "Correcting the overlap",
          "task": "Add the blue-head and blue-feather counts. Trace how often a duck with both blue features was included.",
          "card": "inclusion-exclusion"
        },
        "starting": {
          "label": "Matching the groups",
          "task": "Draw a two-by-two table with heads down the side and feathers across the top. Mark where 250 belongs."
        },
        "recognition": {
          "label": "Interpreting the intersection",
          "task": "Point to the ducks that are counted by both blue descriptions. Which group is counted by neither?"
        },
        "carelessness": {
          "label": "Taking the complement",
          "task": "Name the colors of a duck outside both blue groups before subtracting from the total."
        },
        "timing": {
          "label": "Filling every table cell",
          "task": "Subtract the blue-headed red-feather count directly from the total with red feathers."
        },
        "connect": {
          "label": "Testing the other cell",
          "task": "Recover the number with a red head and blue feathers. Add all four groups to check the count."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Split the blue-headed ducks by feather color. Remove just the red-feathered ones from the red-feather total."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-general-3": {
    "practiceCard": "sphere-formulas",
    "insight": "Use the same volume for the cylinder and sphere.",
    "check": "The radius is cubed in the sphere formula and squared in the cylinder formula.",
    "diagnostic": {
      "question": "Which step in comparing the volumes needs practice?",
      "choices": {
        "concept": {
          "label": "Setting up the sphere",
          "task": "Write the sphere volume with an unknown radius. Cancel the shared factor of pi.",
          "card": "sphere-formulas"
        },
        "starting": {
          "label": "Computing the coin volume",
          "task": "Find the area of the circular base first, then multiply by the thickness.",
          "card": "prism-pyramid-volumes"
        },
        "recognition": {
          "label": "Deciding what stays fixed",
          "task": "Sketch a thin disk and a sphere. Label the known dimensions and underline the common quantity."
        },
        "carelessness": {
          "label": "Taking the cube root",
          "task": "Cube your proposed fraction by cubing the numerator and denominator separately. Substitute into both volumes."
        },
        "timing": {
          "label": "Working with decimals",
          "task": "Leave one half as a fraction and cancel pi before extracting a cube root."
        },
        "connect": {
          "label": "Changing the volume",
          "task": "Keep the cylinder radius fixed and multiply the thickness by eight. Predict the new sphere radius."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Use your radius to compute the height a cylinder of radius three would need for the same volume."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-general-4": {
    "practiceCard": "setting-up-proportions",
    "insight": "The twenty new comics increase both the comic count and the total count.",
    "check": "The question asks for the size of the collection before the purchase.",
    "diagnostic": {
      "question": "Where did the book fractions become hard to track?",
      "choices": {
        "concept": {
          "label": "Updating both counts",
          "task": "Write the new fraction from your after column. Which two entries have increased by twenty?",
          "card": "setting-up-proportions"
        },
        "starting": {
          "label": "Choosing the unknown",
          "task": "Make before and after columns for comics and for all books. Label the original total x."
        },
        "recognition": {
          "label": "Finding the unchanged category",
          "task": "Mark which kind of book was never bought. Compare its share of the collection before and after the sale."
        },
        "carelessness": {
          "label": "Checking the original collection",
          "task": "Use your proposed original total to compute both comic counts and simplify both fractions."
        },
        "timing": {
          "label": "Testing possible totals",
          "task": "Let the original number of comics be one unit. Express both new counts using that unit and twenty."
        },
        "connect": {
          "label": "Changing the purchase",
          "task": "Double the number of comics bought while keeping both fractions fixed. Predict how the original collection size must change."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Keep the nature book count fixed and express it as a fraction of the total at each stage."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-general-5": {
    "practiceCard": "line-forms",
    "insight": "Use the same rise per horizontal unit on both segments.",
    "check": "The last horizontal change starts at four.",
    "diagnostic": {
      "question": "What made it difficult to extend the line?",
      "choices": {
        "concept": {
          "label": "Finding the slope",
          "task": "Subtract the two y coordinates in the same order as the two x coordinates. Label the rise and run.",
          "card": "line-forms"
        },
        "starting": {
          "label": "Choosing the starting point",
          "task": "Start at (4,4). Count the horizontal steps to x=7 before using the slope."
        },
        "recognition": {
          "label": "Using a half interval",
          "task": "Compare the horizontal distance from 4 to 7 with that from −2 to 4. What fraction of the original rise is needed?"
        },
        "carelessness": {
          "label": "Checking the height",
          "task": "Compute the slope from (−2,1) to your new point and compare with the original slope."
        },
        "timing": {
          "label": "Solving for the intercept first",
          "task": "Use the nearest known point and the slope directly. Write the height as a starting value plus a change."
        },
        "connect": {
          "label": "Checking the reverse move",
          "task": "Move left from x=4 by three units instead. Compare the two resulting heights with 4."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Find the intercept from either given point. Test the resulting line on the other point before using x=7."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-general-6": {
    "practiceCard": "casework-method",
    "insight": "Fix Eric's roll first and count Harrison's allowed outcomes.",
    "check": "Include equal rolls, even when Eric rolls one.",
    "diagnostic": {
      "question": "Which part of counting winning rolls needs work?",
      "choices": {
        "concept": {
          "label": "Counting possible outcomes",
          "task": "Draw a table with one axis for each die. Check the number of rows and columns against the side counts.",
          "card": "basic-probability"
        },
        "starting": {
          "label": "Choosing which die to fix",
          "task": "Hold Eric's roll at three. List Harrison's losing or tying rolls. Repeat for four.",
          "card": "casework-method"
        },
        "recognition": {
          "label": "Allowing ties",
          "task": "Mark all tied rolls in the outcome table. How many cells would change if Eric had to win strictly?"
        },
        "carelessness": {
          "label": "Summing the winning rows",
          "task": "Write the first and last row counts including ties. Use the arithmetic sum and divide by all cells.",
          "card": "arithmetic-series"
        },
        "timing": {
          "label": "Writing all ordered rolls",
          "task": "Count the cells row by row using the row number alone. Add the first and last rows in pairs."
        },
        "connect": {
          "label": "Comparing different dice",
          "task": "Give both players nine-sided dice. Use symmetry and the tie probability to check your row count."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Fix Harrison's roll instead. Account separately for rolls above nine and compare your total."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-general-8": {
    "practiceCard": "regular-hexagon-area",
    "insight": "The same circle touches outer sides and passes through inner vertices.",
    "check": "A change of scale in length is squared in the area formula.",
    "diagnostic": {
      "question": "Which part of the nested hexagons needs another look?",
      "choices": {
        "concept": {
          "label": "Finding the outer apothem",
          "task": "Cut one of the six outer triangles in half. Label the hypotenuse and half the base.",
          "card": "special-right-triangles"
        },
        "starting": {
          "label": "Identifying the shared radius",
          "task": "Draw the center, an outer side midpoint and an inner vertex. Identify the two equal segments."
        },
        "recognition": {
          "label": "Recognizing the inner side",
          "task": "Join adjacent inner vertices to the center. Use the central angle to classify that triangle."
        },
        "carelessness": {
          "label": "Using the correct side",
          "task": "Put the inner side length into the hexagon area formula. Check that the result is smaller than the outer area.",
          "card": "regular-hexagon-area"
        },
        "timing": {
          "label": "Recomputing every triangle",
          "task": "Find the ratio of the inner and outer sides. Square it to compare the areas directly."
        },
        "connect": {
          "label": "Repeating the construction",
          "task": "Inscribe a circle and another hexagon once more. Predict what fraction of the original area remains."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Compute the area of one inner equilateral triangle and explain why six copies fill the hexagon."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-general-9": {
    "practiceCard": "organized-listing",
    "insight": "List the powers and the numbers immediately following them in two columns.",
    "check": "Count crossed-out numbers once even when they qualify in both columns.",
    "diagnostic": {
      "question": "Which part of the crossing-out count was difficult?",
      "choices": {
        "concept": {
          "label": "Understanding a power of two",
          "task": "List powers starting at exponent zero. Explain why the first term is one and the last below 2018 is 1024.",
          "card": "organized-listing"
        },
        "starting": {
          "label": "Choosing endpoints",
          "task": "Write powers of two until the first one above 2018. Check whether one belongs on the list.",
          "card": "organized-listing"
        },
        "recognition": {
          "label": "Spotting double counts",
          "task": "Compare the parity of a power and its successor. Find the exceptional pair of consecutive powers."
        },
        "carelessness": {
          "label": "Counting what remains",
          "task": "Repeat on the numbers 1 through 10 and compare the remaining list with the subtraction rule."
        },
        "timing": {
          "label": "Scanning the whole list",
          "task": "Write only the powers and their successors, stopping before the first power outside the range."
        },
        "connect": {
          "label": "Testing an endpoint",
          "task": "Replace the upper limit by 1024. Which power now has a successor outside the list?"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Group the numbers into intervals between successive powers and count the survivors in each interval."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-general-10": {
    "practiceCard": "age-problems",
    "insight": "Add ten to both ages before comparing them.",
    "check": "The ones digit must be between zero and nine. Check that the future ages have the stated ratio.",
    "diagnostic": {
      "question": "Which step in combining ages and digits needs practice?",
      "choices": {
        "concept": {
          "label": "Writing the future ages",
          "task": "Make a row for today and one ten years later. Double Carly's entire future age.",
          "card": "age-problems"
        },
        "starting": {
          "label": "Expressing the digit sum",
          "task": "For a two-digit age with digits a and b, write the age and the digit sum side by side."
        },
        "recognition": {
          "label": "Justifying two digits",
          "task": "Compare the smallest three-digit number with twice the largest three-digit sum plus ten. Explain why more digits cannot help."
        },
        "carelessness": {
          "label": "Restricting the digits",
          "task": "Test consecutive tens digits in your formula for the ones digit. Rule out all values outside zero through nine."
        },
        "timing": {
          "label": "Guessing ages one at a time",
          "task": "Solve the digit equation for the units digit. Bound the tens digit using the allowed range of the units digit."
        },
        "connect": {
          "label": "Changing the time shift",
          "task": "Repeat with a wait of nine years. Verify each candidate against the new future ages."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "If you tried possible ages, use the maximum digit sum for each digit length to show where the search can stop."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-general-11": {
    "practiceCard": "squeeze-between-squares",
    "insight": "Count squares up to your proposed answer.",
    "check": "Shifting past a new square changes the number of skipped terms.",
    "diagnostic": {
      "question": "Where did the index shift become confusing?",
      "choices": {
        "concept": {
          "label": "Locating the next square",
          "task": "Find the consecutive squares around 2018, then around your shifted candidate.",
          "card": "squeeze-between-squares"
        },
        "starting": {
          "label": "Counting the missing terms",
          "task": "List the nonsquares through 12 and compare each index with its value. What does the difference count?"
        },
        "recognition": {
          "label": "Noticing a new skipped value",
          "task": "Compare the square counts through 2018 and through 2062. Which square accounts for the change?"
        },
        "carelessness": {
          "label": "Checking the final index",
          "task": "Subtract the number of squares through your answer. Verify that the answer itself is a nonsquare."
        },
        "timing": {
          "label": "Writing out the sequence",
          "task": "Test candidate endpoints using the integer part of the square root to count omissions."
        },
        "connect": {
          "label": "Handling an endpoint square",
          "task": "Find the 20th and 21st nonsquares. Check what happens to the index as you pass 25."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Use the block between successive squares. Count the nonsquares before that block and your offset inside it."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-general-12": {
    "practiceCard": "angle-chasing",
    "insight": "Look for the three adjacent angles on the straight side through F.",
    "check": "The angle at F formed with FC is supplementary to the interior angle at C.",
    "diagnostic": {
      "question": "Which angle in the pentagon was hard to place?",
      "choices": {
        "concept": {
          "label": "Finding the interior angle",
          "task": "Divide the pentagon into triangles from one vertex. Use the total angle sum and regularity.",
          "card": "polygon-angle-sums"
        },
        "starting": {
          "label": "Transferring the angle to F",
          "task": "Trace BC as the transversal of FG and CD. Mark the two interior angles on the same side.",
          "card": "angle-chasing"
        },
        "recognition": {
          "label": "Using the equilateral triangle",
          "task": "Mark the exact rays enclosing the 60-degree angle at F. Keep that angle separate from the angle against BC."
        },
        "carelessness": {
          "label": "Using the straight angle",
          "task": "List the rays FB, FA, FG and FC in order. Label the three angles between them before subtracting."
        },
        "timing": {
          "label": "Chasing too many angles",
          "task": "Focus on the angles at C and F only. Which three known facts determine them?"
        },
        "connect": {
          "label": "Checking the mirror image",
          "task": "Reflect the pentagon through its symmetry axis through A. Name the angle at G matching the requested angle."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Use symmetry about the line through A and the midpoint of CD. Then work in triangle ABF."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-general-13": {
    "practiceCard": "exponent-tracking",
    "insight": "Track only the exponent of three in each term.",
    "check": "The term at index one contains no factor of three.",
    "diagnostic": {
      "question": "Which part of the exponent recurrence needs work?",
      "choices": {
        "concept": {
          "label": "Updating an exponent",
          "task": "Multiply 18 by 6 and count factors of three before and after multiplication.",
          "card": "exponent-tracking"
        },
        "starting": {
          "label": "Starting the sequence",
          "task": "Write each of the first four terms as a product of powers of two and three. Extract the second exponent."
        },
        "recognition": {
          "label": "Recognizing the additive sequence",
          "task": "Compare consecutive exponents with consecutive original terms. Explain why the same recurrence operation cannot describe both lists."
        },
        "carelessness": {
          "label": "Keeping the index aligned",
          "task": "Write the term numbers above the exponents. Check that the exponent at index four matches the factorization of 18."
        },
        "timing": {
          "label": "Multiplying large terms",
          "task": "Replace each term with the exponent alone and compute the next two entries using addition."
        },
        "connect": {
          "label": "Changing the prime",
          "task": "Track the exponent of two alongside the exponent of three. Explain the shift between the two lists."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "If you recognized Fibonacci numbers, identify which Fibonacci index corresponds to the first term and verify the next two indices."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-general-14": {
    "practiceCard": "grid-path-fill",
    "insight": "Cross out the four corners of each hole before filling the grid.",
    "check": "A forbidden corner always gets zero, even when paths reach its neighbors.",
    "diagnostic": {
      "question": "Where did the path count become difficult?",
      "choices": {
        "concept": {
          "label": "Counting safe arrivals",
          "task": "Separate paths by their last step. Practice on the first three rows, setting each blocked point to zero.",
          "card": "grid-path-fill"
        },
        "starting": {
          "label": "Marking forbidden points",
          "task": "From each lower left corner, add one to x, y or both. Mark all eight points on a seven-by-seven array."
        },
        "recognition": {
          "label": "Separating vertices from cells",
          "task": "Mark the corners of one hole on a small grid. Which paths touch a corner without passing through the interior?"
        },
        "carelessness": {
          "label": "Checking the boundary",
          "task": "Fill the bottom and left edges first. Compare a small unobstructed rectangle with its binomial path count.",
          "card": "grid-paths"
        },
        "timing": {
          "label": "Enumerating entire routes",
          "task": "Fill one row at a time and keep only the preceding row and the current left neighbor."
        },
        "connect": {
          "label": "Checking a changed obstacle",
          "task": "On a two-by-two grid, block the center point. Count the surviving paths by subtraction and by filling the grid."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "If you split paths into regions, prove that every safe path enters exactly one region and check the routes along the outer edges."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-general-15": {
    "practiceCard": "modular-basics",
    "insight": "Fix x first. Its residue determines the required residue of y.",
    "check": "Only one residue class can give equal entries.",
    "diagnostic": {
      "question": "Which part of counting the distinct choices needs practice?",
      "choices": {
        "concept": {
          "label": "Pairing residues",
          "task": "Make a row for each residue from zero to four. Write the partner that makes the sum divisible by five.",
          "card": "modular-basics"
        },
        "starting": {
          "label": "Removing equal entries",
          "task": "Set y equal to x in the divisibility condition. Identify every number from 1 to 25 that must be removed.",
          "card": "casework-method"
        },
        "recognition": {
          "label": "Seeing uniform residue counts",
          "task": "Divide 1 through 25 into blocks of five. Count how many representatives of a fixed residue occur in each block."
        },
        "carelessness": {
          "label": "Keeping the order",
          "task": "Check the choices (1,4) and (4,1). Track which coordinate is fixed when you count partners."
        },
        "timing": {
          "label": "Writing every pair",
          "task": "Count partners for a single fixed x first. Multiply by the number of choices for x before removing equal entries."
        },
        "connect": {
          "label": "Changing the order convention",
          "task": "Count unordered pairs under the same condition. Explain why no remaining pair is unchanged when the entries swap."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Repeat on the integers 1 through 10 and compare a full list of ordered pairs with your counting rule."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-general-16": {
    "practiceCard": "unfold-the-surface",
    "insight": "The turtle can use the full space diagonal. Flatten two faces to see the rabbit's route.",
    "check": "Convert each distance to a time using that animal's own speed.",
    "diagnostic": {
      "question": "What was hard about comparing the two cube routes?",
      "choices": {
        "concept": {
          "label": "Finding the interior distance",
          "task": "Find a face diagonal, then combine it with the perpendicular third edge.",
          "card": "space-diagonal"
        },
        "starting": {
          "label": "Unfolding the surface",
          "task": "Draw two adjacent square faces flat. Mark the start and opposite corner and label the rectangle's dimensions.",
          "card": "unfold-the-surface"
        },
        "recognition": {
          "label": "Choosing the face rectangle",
          "task": "Mark the opposite vertices on a two-face net. Check that the diagonal crosses the common edge within the faces."
        },
        "carelessness": {
          "label": "Subtracting the times",
          "task": "Make a distance, speed and time row for each animal. Check that the faster arrival gives a positive wait for the rabbit."
        },
        "timing": {
          "label": "Trying many cube nets",
          "task": "Use symmetry to compare routes crossing different edges between a start face and a finish face."
        },
        "connect": {
          "label": "Scaling the race",
          "task": "Halve the side length while keeping the speeds unchanged. Predict the effect on the waiting time."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Locate the crossing point on the common edge of two faces and verify that both halves of the surface route have equal length."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-general-17": {
    "practiceCard": "area-by-pieces",
    "insight": "Trace a taut string around the two squares to see the convex cover.",
    "check": "Count the shared square once and add only the regions inside the string.",
    "diagnostic": {
      "question": "Which areas in the covering hexagon were difficult to identify?",
      "choices": {
        "concept": {
          "label": "Accounting for the overlap",
          "task": "Color the shared square separately. Count how many times it appears in the sum of the two areas.",
          "card": "area-by-pieces"
        },
        "starting": {
          "label": "Positioning the squares",
          "task": "Draw the first square on a grid. Place the second so their common corner region is one unit wide and one unit high."
        },
        "recognition": {
          "label": "Tracing the convex boundary",
          "task": "Trace straight segments between exposed corners. Identify the two boundary segments that are not sides of either square."
        },
        "carelessness": {
          "label": "Measuring the corner triangles",
          "task": "Mark the lengths left on each side after removing the shared unit. Compute the area of one triangular gap."
        },
        "timing": {
          "label": "Counting individual grid pieces",
          "task": "Start with the large bounding square and subtract the two triangular corners in one calculation."
        },
        "connect": {
          "label": "Changing the overlap",
          "task": "Repeat for two side-three squares sharing a side-two square. How do the two gap triangles change?"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Enclose the figure in a larger square and subtract the two corners outside the convex hexagon."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-general-18": {
    "practiceCard": "sfft",
    "insight": "Complete a product by adding the square of the common coefficient.",
    "check": "The factors may both be negative. Check the original denominators after shifting back.",
    "diagnostic": {
      "question": "Which step in counting the reciprocal pairs needs practice?",
      "choices": {
        "concept": {
          "label": "Counting signed factors",
          "task": "Factor 2018 and list the exponent choices for a positive divisor of its square. Then include negative first factors.",
          "card": "number-of-divisors"
        },
        "starting": {
          "label": "Creating the product",
          "task": "Expand (a−t)(b−t) and match the coefficients after clearing the fractions. Identify the missing constant.",
          "card": "sfft"
        },
        "recognition": {
          "label": "Assigning both factors",
          "task": "Choose a signed divisor for the first factor. Explain why that determines the second and whether reversing them changes the pair."
        },
        "carelessness": {
          "label": "Rejecting an invalid pair",
          "task": "Set a equal to zero in the transformed equation and solve for b. Check that pair against the original fractions."
        },
        "timing": {
          "label": "Searching integer denominators",
          "task": "Replace the denominator search with the divisor list of the fixed product. Stop once every signed divisor has been used."
        },
        "connect": {
          "label": "Checking a smaller denominator",
          "task": "Replace 2018 by 2 and list every valid pair, including negative entries. Compare with your divisor rule."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Solve for b in terms of a. Show exactly when the remaining denominator divides the constant numerator."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-general-19": {
    "practiceCard": "magic-squares",
    "insight": "The repeated 11 reveals the output of the broken key.",
    "check": "A candidate center fixes the magic sum. Check the left entry of its row against the displayed digits.",
    "diagnostic": {
      "question": "Which clue in the damaged magic square needs another look?",
      "choices": {
        "concept": {
          "label": "Relating center and sum",
          "task": "Add the two diagonals, the middle row and the middle column. Count how many extra times the center appears.",
          "card": "magic-squares"
        },
        "starting": {
          "label": "Identifying the faulty output",
          "task": "Compare the two equal displays with the distinct-entry requirement. List the digits absent from the whole display."
        },
        "recognition": {
          "label": "Distinguishing input and output",
          "task": "A key always prints a different digit. Which displayed digits can you rule out as the broken input, and why?"
        },
        "carelessness": {
          "label": "Testing a restoration",
          "task": "Restore one proposed grid. Check that one consistent replacement reproduces all nine displays and verify both diagonals."
        },
        "timing": {
          "label": "Restoring nine cells at once",
          "task": "Start with the center and the fixed right entry of the middle row. Determine the left entry before considering any other row."
        },
        "connect": {
          "label": "Checking the center rule",
          "task": "Construct the ordinary magic square using 1 through 9. Verify the relation between its center and its line sum."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Compare the units digits of the row sums. Use them to reconstruct the repeated displays and check the full grid."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-general-20": {
    "practiceCard": "special-right-triangles",
    "insight": "Use BD as the common base for two right triangles.",
    "check": "Compare the sum of the projected lengths with the full diagonal before adding heights.",
    "diagnostic": {
      "question": "Which part of locating the two perpendicular feet needs work?",
      "choices": {
        "concept": {
          "label": "Matching legs and angles",
          "task": "For each right triangle mark the hypotenuse, the leg along BD and the perpendicular leg. Use the two special angle ratios.",
          "card": "special-right-triangles"
        },
        "starting": {
          "label": "Choosing the common base",
          "task": "Draw BD horizontally. Put A and C on opposite sides and draw both perpendiculars."
        },
        "recognition": {
          "label": "Interpreting convexity",
          "task": "Sketch A and C on the same side of BD, then on opposite sides. Which arrangement lets the diagonals intersect inside?"
        },
        "carelessness": {
          "label": "Checking the feet coincide",
          "task": "Measure both feet from B by reversing the distance measured from D. Compare their positions."
        },
        "timing": {
          "label": "Starting with two cosine laws",
          "task": "Use the known angles to draw the perpendiculars first. See whether any unknown angle is needed."
        },
        "connect": {
          "label": "Changing the diagonal",
          "task": "Lengthen BD by one unit while keeping the two angles and side lengths. Compute the horizontal gap between the feet and the new AC."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Find the coordinates of A and C with B at the origin. Compare their horizontal coordinates before using a distance formula."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-general-21": {
    "practiceCard": "modular-basics",
    "insight": "The smallest positive cube root that works also gives the smallest n.",
    "check": "A candidate multiple is enough only after all smaller positive roots have been excluded.",
    "diagnostic": {
      "question": "What made the smallest cube shift difficult?",
      "choices": {
        "concept": {
          "label": "Testing in increasing order",
          "task": "Make columns for the root, its cube and the remainder modulo 37. Stop at the first match.",
          "card": "organized-listing"
        },
        "starting": {
          "label": "Finding the target residue",
          "task": "Subtract 64 from a multiple of 37. Reduce the resulting negative residue to the range zero through 36.",
          "card": "modular-basics"
        },
        "recognition": {
          "label": "Recognizing monotonicity",
          "task": "Compare the order of positive cube roots with the order of the resulting shifted cubes. Why can you stop at the first success?"
        },
        "carelessness": {
          "label": "Recovering n",
          "task": "Add back the shift and check both divisibility and the positivity of the cube."
        },
        "timing": {
          "label": "Factoring a large expression",
          "task": "Compute the first few cube residues modulo 37 before trying to solve a general congruence."
        },
        "connect": {
          "label": "Checking another residue",
          "task": "Find another positive root giving the same remainder by increasing the first root by 37. Explain why it cannot improve the answer."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "If you factored the sum of cubes, consider both factors and verify that no smaller positive root was missed."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-general-23": {
    "practiceCard": "geometric-probability",
    "insight": "Keep only the part of each unit disk inside the board.",
    "check": "Check the distance between adjacent centers before adding all six areas.",
    "diagnostic": {
      "question": "Which part of the corner probability needs practice?",
      "choices": {
        "concept": {
          "label": "Choosing the denominator",
          "task": "Compute the whole board area from six equilateral triangles. Divide the favorable area by that total.",
          "card": "geometric-probability"
        },
        "starting": {
          "label": "Finding a corner sector",
          "task": "Draw the two sides meeting at one vertex. Find the interior angle and its fraction of a full turn.",
          "card": "circle-basics"
        },
        "recognition": {
          "label": "Checking for overlap",
          "task": "Compare twice the disk radius with the shortest distance between two vertices."
        },
        "carelessness": {
          "label": "Converting the angle to a fraction",
          "task": "Check that the total angle of six equal corner sectors matches the interior angle sum of a hexagon."
        },
        "timing": {
          "label": "Drawing whole circles",
          "task": "Use the sum of the hexagon angles to obtain the combined sector area in one step."
        },
        "connect": {
          "label": "Changing the corner distance",
          "task": "Halve the corner distance. Determine how the area of each sector changes and check whether overlap is possible."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Split the hexagon into six congruent triangles and account for the two half-sectors in one triangle."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-general-24": {
    "practiceCard": "cryptarithms",
    "insight": "The difference of the two three-digit numbers is the square root of the first.",
    "check": "Check that every different letter receives a different digit, including U.",
    "diagnostic": {
      "question": "What made the alphametic search difficult?",
      "choices": {
        "concept": {
          "label": "Tracking the repeated letter",
          "task": "Underline the units digit of the square and the tens digit of the sum. Compare these positions for each candidate.",
          "card": "cryptarithms"
        },
        "starting": {
          "label": "Bounding the search",
          "task": "Find the first and last three-digit perfect squares. List roots in that interval instead of guessing all letter assignments.",
          "card": "organized-listing"
        },
        "recognition": {
          "label": "Using the unchanged hundreds digit",
          "task": "Adding the square root increases the number by at least ten. Explain why the tens digit must increase if the hundreds digit is fixed."
        },
        "carelessness": {
          "label": "Rejecting a repeated digit",
          "task": "Write the four letter assignments for 324+18=342. Which two different letters receive the same digit?"
        },
        "timing": {
          "label": "Trying four independent digits",
          "task": "Start from the possible roots and keep only squares with three different digits and the required tens-digit order."
        },
        "connect": {
          "label": "Checking the distinctness rule",
          "task": "Temporarily allow M and U to agree. Find the extra candidate and explain why the original wording excludes it."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Use the column addition constraints to generate candidates and square each proposed difference to recover the original number."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2018-smt-general-25": {
    "practiceCard": "vietas-general",
    "insight": "The first two coefficient conditions already contradict the restriction on the roots.",
    "check": "Substitute the proposed value into the polynomial and check all three roots against the question.",
    "diagnostic": {
      "question": "Which step in checking the published answer needs review?",
      "choices": {
        "concept": {
          "label": "Comparing the pairwise products",
          "task": "Expand the three pairwise products and combine them. Compare the coefficient of x with the geometric sequence condition.",
          "card": "vietas-general"
        },
        "starting": {
          "label": "Centering the three roots",
          "task": "Call the middle root m. Express both neighboring roots using the common difference.",
          "card": "arithmetic-series"
        },
        "recognition": {
          "label": "Recognizing the contradiction",
          "task": "Compare the middle root with the common difference. What happens to the first root if those two are equal?"
        },
        "carelessness": {
          "label": "Checking nonzero roots",
          "task": "Factor the equation from the first two coefficients without division. Identify the root that vanishes on each branch."
        },
        "timing": {
          "label": "Using the constant too early",
          "task": "Use only the first two Vieta relations. Check the three root restrictions before computing the product."
        },
        "connect": {
          "label": "Repairing the statement",
          "task": "Allow a zero first root but keep the middle root nonzero. Revisit the constant term and check the published answer."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Rebuild the cubic from the proposed sequence and test the constant term against the nonzero-root condition."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2022-smt-algebra-10": {
    "practiceCard": "chebyshev-polynomials",
    "insight": "With x = 2cos t, the cubic x³ − 3x becomes 2cos 3t. So iterating it n times gives 2cos(3ⁿt), and the roots of every iterate are explicit.",
    "check": "Test n = 1: f(x)/x = x² − 3 has roots √3 and −√3, so the sum is 2/3. Your formula (9ⁿ − 1)/12 must give 2/3 at n = 1.",
    "diagnostic": {
      "question": "Which step in summing 1/r² over the roots needs practice?",
      "choices": {
        "recognition": {
          "label": "Finding a formula for the iterates",
          "task": "Write f(2cos t) with the triple-angle identity. Then write f(f(2cos t)) and state the pattern.",
          "card": "chebyshev-polynomials"
        },
        "concept": {
          "label": "Summing the squared cosecants or secants",
          "task": "For N = 3, compute csc² 60° + csc² 120° and compare it with (N² − 1)/3. Then repeat for N = 9 with a calculator.",
          "card": "cosecant-cotangent-square-sums"
        },
        "starting": {
          "label": "Using coefficients in place of the roots",
          "task": "For c₁ + c₃u + c₅u² + … with u = x², the sum of 1/u over its roots is −c₃/c₁. Explain why the sum of 1/r² over the roots r = ±√u is twice that."
        },
        "carelessness": {
          "label": "A factor of 2, or the root 0",
          "task": "Each value r² belongs to two roots, r and −r, and 0 is not a root of f(x)/x. Check both points on f(x)/x = x² − 3."
        },
        "timing": {
          "label": "Expanding the iterates",
          "task": "Do not expand. Only the roots, or the two lowest coefficients, are needed. Find those two for f(f(x)) without writing the other terms."
        },
        "connect": {
          "label": "I understood the steps but could not connect them.",
          "task": "Write the three steps in order: substitute x = 2cos t, list the nonzero roots, and sum 1/r² with N = 3ⁿ."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "If you used a recurrence for the sum Sₙ, check that S₁ = 2/3 and S₂ = 20/3."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2023-girls-in-math-at-yale-individual-12": {
    "practiceCard": "completing-the-square",
    "insight": "In the logarithms a, b, c the constraint is a ball: a² + b² + c² ≤ 24a + 16b + 18c. The largest value of a linear expression on a ball is its value at the center plus the radius times the length of the coefficient vector.",
    "check": "The center is (12, 8, 9) and 144 + 64 + 81 = 289 = 17². At the center (5a + 3b + c)/2 is 93/2, so the maximum must be larger than 46.5.",
    "diagnostic": {
      "question": "Which step in finding the maximum needs practice?",
      "choices": {
        "starting": {
          "label": "Rewriting the inequality in logarithms",
          "task": "Let a = log x. Write log(x^(log x)) and log √(x¹²) in terms of a. Then clear the denominator, and say why its sign is known.",
          "card": "take-logs-linearize"
        },
        "recognition": {
          "label": "Seeing the constraint as a ball",
          "task": "Complete the squares in a² + b² ≤ 6a + 8b and name the center and the radius.",
          "card": "completing-the-square"
        },
        "concept": {
          "label": "Maximizing a linear expression on a ball",
          "task": "Find the largest value of 3a + 4b when (a − 1)² + (b − 2)² ≤ 25, and the point where it occurs.",
          "card": "cauchy-schwarz"
        },
        "carelessness": {
          "label": "The factor ½ or the arithmetic",
          "task": "There are two square roots: the base gives 4 · ½ = 2, and the target is ½(5a + 3b + c). Recompute 5 · 12 + 3 · 8 + 9 and 12² + 8² + 9²."
        },
        "timing": {
          "label": "Using too many variables at once",
          "task": "Solve the version with x and y only first: the same three steps, with a circle in place of a ball."
        },
        "connect": {
          "label": "I understood the steps but could not connect them.",
          "task": "Write the steps in order: take logarithms, complete the squares, bound the linear expression, and check that the equality point has a, b, c > 0."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "If you used Lagrange multipliers, the point should be (12, 8, 9) plus 17/√35 times (5, 3, 1)."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2016-cmimc-algebra-10": {
    "practiceCard": "largest-term-ratio",
    "insight": "Multiplying by x turns Fₘ into Fₘ₊₁ − Fₘ₋₁, so the coefficients count walks that never go below 0. Their sizes are differences of neighboring binomial coefficients, and the ratio of consecutive sizes finds the peak.",
    "check": "With k = 1000 − 2j, the size grows from k to k − 2 exactly when k² > 1002. Test k = 32 and k = 30: 1024 > 1002, but 900 < 1002.",
    "diagnostic": {
      "question": "Which step in finding the largest coefficient needs practice?",
      "choices": {
        "concept": {
          "label": "Finding the peak from the ratio of consecutive terms",
          "task": "For which j is C(20, j)·3ʲ largest? Form the ratio of the term at j + 1 to the term at j, and find the last j for which it is above 1.",
          "card": "largest-term-ratio"
        },
        "starting": {
          "label": "Finding a pattern in the coefficients",
          "task": "Write x², x³ and x⁴ in terms of F₀, F₁, F₂, F₃ and F₄. Get each one from the one before, using xFₘ = Fₘ₊₁ − Fₘ₋₁."
        },
        "recognition": {
          "label": "Recognizing differences of binomial coefficients",
          "task": "Count the walks of 4 steps, each +1 or −1, that start at 0, never go below 0 and end at 2. Compare the count with C(4, 1) − C(4, 0).",
          "card": "reflection-principle"
        },
        "carelessness": {
          "label": "Rounding at the end, or turning j into k",
          "task": "The sizes rise while j < 484.17. Compare j = 484 with j = 485: which is larger? Then compute k = 1000 − 2j for that one."
        },
        "timing": {
          "label": "Expanding too many powers by hand",
          "task": "The powers up to x⁴ are enough to guess the pattern. Prove the guess with one step from xⁿ to xⁿ⁺¹."
        },
        "connect": {
          "label": "I understood the steps but could not connect them.",
          "task": "Write the three steps in order: find |λ| as a difference of binomial coefficients, find where consecutive sizes stop rising, and turn that j into k."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Test your method on x⁸ in place of x¹⁰⁰⁰. The sizes at k = 8, 6, 4, 2, 0 should be 1, 7, 20, 28, 14."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2016-cmimc-combinatorics-9": {
    "practiceCard": "total-expectation",
    "insight": "Average S for each value of p first. For p > 1 the average is p²/2, but p = 1 is a separate case where S = 1, and it happens almost half the time.",
    "check": "Your formula must give S = 1 when p = 1. If it gives 1/2, add (1/2)·P(p = 1) = 1007/4032.",
    "diagnostic": {
      "question": "Which step in finding the expected value needs practice?",
      "choices": {
        "concept": {
          "label": "Averaging over the cases of p",
          "task": "Two numbers are chosen from 1, 2, 3, 4 and p is the smaller. Find P(p = 1), P(p = 2) and P(p = 3), and use them to find the average of p².",
          "card": "total-expectation"
        },
        "starting": {
          "label": "Finding the average of S for a fixed p",
          "task": "Let p = 5. The potatoes 1, 2, 3, 4 are all still in the box. Which of them is drawn first, and with what probability? Find the average of 5q."
        },
        "recognition": {
          "label": "Summing the binomial coefficients",
          "task": "Find C(2, 2) + C(3, 2) + C(4, 2) + C(5, 2) as one binomial coefficient. Then find 1·C(5, 2) + 2·C(4, 2) + 3·C(3, 2) + 4·C(2, 2) in the same way.",
          "card": "hockey-stick"
        },
        "carelessness": {
          "label": "The case p = 1",
          "task": "Read the rule for S when no smaller potato exists. Find S when p = 1, compare it with p²/2, and find the probability of this case."
        },
        "timing": {
          "label": "The algebra with large numbers was too long",
          "task": "Find the averages of p and of p(p + 1) with hockey-stick sums, and subtract to get the average of p². Cancel common factors before multiplying."
        },
        "connect": {
          "label": "I understood the steps but could not connect them.",
          "task": "Write the steps in order: the average of S for each p, the probability of each p, the sum, and the correction for p = 1."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Test your method on a box of 5 potatoes with 2 chosen. The expected value should be 27/10."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2019-bmmt-individual-19": {
    "practiceCard": "unfold-the-surface",
    "insight": "On the unrolled cone the shortest way is a straight segment. The only thing to find first is the angle of the sector, and it comes from the base circumference.",
    "check": "The distance must be less than 6, the way straight over the vertex, and less than 2π, the way along the base circle. 3√3 is about 5.2.",
    "diagnostic": {
      "question": "Which step in finding the shortest way needs practice?",
      "choices": {
        "concept": {
          "label": "Unrolling the cone into a sector",
          "task": "A cone has base radius 1 and slant height 4. Find the angle of the sector you get when you cut it along a slant line and unroll it.",
          "card": "cone-formulas"
        },
        "starting": {
          "label": "Knowing how to begin with a path on a curved surface",
          "task": "On a cylinder with circumference 6 and height 4, two points are on opposite sides, one on the bottom rim and one on the top rim. Unroll the side and draw both points on the rectangle. How long is the segment between them?",
          "card": "unfold-the-surface"
        },
        "recognition": {
          "label": "Finding the angle between the two points",
          "task": "The whole sector here has 240°. Mark the start in the middle of the arc instead of at its end. Where does the opposite point go, and what angle lies between them?"
        },
        "carelessness": {
          "label": "Mixing up the height and the slant height",
          "task": "Draw the right triangle with legs 2 and √5. Which side becomes the radius of the sector?"
        },
        "timing": {
          "label": "Comparing many paths on the cone",
          "task": "Draw only the sector and one straight segment. Explain in one sentence why no other path has to be checked."
        },
        "connect": {
          "label": "I understood the steps but could not connect them.",
          "task": "Write the chain in order: slant height, arc length, angle of the sector, half of it, chord."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Test your method on a cone with base radius 1 and slant height 2. The sector is a half disk, and opposite points should be 2√2 apart."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2022-smt-algebra-1": {
    "practiceCard": "rationalizing",
    "insight": "The conjugate of √a + √b makes the denominator 1 here. The numerator a + b + √(ab) is the other factor of a difference of cubes, so every term becomes b√b − a√a.",
    "check": "The terms increase. The first one is about 2.37 and the last one about 8.42, so thirty terms must add up to something between 71 and 253. 126√2 is about 178.",
    "diagnostic": {
      "question": "Which step in finding the sum needs practice?",
      "choices": {
        "concept": {
          "label": "Removing the radicals from the denominator",
          "task": "Write 1/(√6 + √5) and 3/(√7 − 2) without a radical in the denominator.",
          "card": "rationalizing"
        },
        "starting": {
          "label": "Knowing how to begin with a long sum of fractions",
          "task": "Work out only the first two terms, each without a radical in the denominator. Which part of the first one cancels a part of the second?",
          "card": "telescoping"
        },
        "recognition": {
          "label": "Seeing the difference of cubes",
          "task": "Put x = √b and y = √a. Write the numerator a + b + √(ab) with x and y, and multiply it by x − y."
        },
        "carelessness": {
          "label": "The first or the last term of the collapsed sum",
          "task": "For the shorter sum that ends with (9 + √20)/(√4 + √5), write all three differences and cross out what cancels. What is left?"
        },
        "timing": {
          "label": "I rationalized every fraction separately",
          "task": "Do the calculation once for the general term with a and a + 1. Then write only the first and the last difference."
        },
        "connect": {
          "label": "I understood the steps but could not connect them.",
          "task": "Write the chain in order: general term, conjugate, difference of cubes, cancellation, simplifying 32√32."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Test your method on the first two terms only. Their sum should be 8 − 2√2."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-mmaths-individual-1": {
    "practiceCard": "bound-and-construct",
    "insight": "When the total fills the shelves with nothing left over, every shelf must be exactly full. Ask which book is hardest to fit on a full shelf.",
    "check": "A lower bound of six from the total width is not an answer until a packing into six shelves is found or ruled out.",
    "diagnostic": {
      "question": "Which step in packing the books needs practice?",
      "choices": {
        "concept": {
          "label": "Turning the total into a condition",
          "task": "Add the widths and divide by 12. What does a remainder of zero say about the empty space on each of six shelves?",
          "card": "bound-and-construct"
        },
        "recognition": {
          "label": "Testing the 5-inch books",
          "task": "List every way to make 12 inches from widths 3, 4, 5 and 6 that uses at least one 5.",
          "card": "casework-method"
        },
        "connect": {
          "label": "Showing seven shelves suffice",
          "task": "Write out seven groups of total width at most 12 that use each book once."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that your packing uses five 4s, five 5s, four 6s and one 3, and explain why one shelf fewer is impossible."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-mmaths-individual-2": {
    "practiceCard": "functional-substitution",
    "insight": "Keep the whole expression mx + b together. The condition turns it into a multiple of the slope, so the first coordinate is never needed.",
    "check": "Write f(x − 1) as f(x) − m and f(x − 2) as f(x) − 2m to check the coefficient 3.",
    "diagnostic": {
      "question": "Which step in finding the slope needs practice?",
      "choices": {
        "concept": {
          "label": "Substituting shifted inputs",
          "task": "Write f(x − 1) and f(x − 2) in terms of f(x) and m.",
          "card": "functional-substitution"
        },
        "recognition": {
          "label": "Seeing that 2026 drops out",
          "task": "Solve f(x) = 2f(x) − 3m for f(x) and compare it with the given second coordinate."
        },
        "carelessness": {
          "label": "Counting the slopes",
          "task": "Find b for your slope and confirm that the line satisfies the condition at x = 2026."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Test your slope with a small point such as (1, 15) in place of (2026, 15). The slope should not change."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-mmaths-individual-3": {
    "practiceCard": "completing-the-square",
    "insight": "Three points on one circle form a right triangle exactly when two of them are ends of a diameter.",
    "check": "A right triangle has only one hypotenuse, so counting by diameters counts each triangle once.",
    "diagnostic": {
      "question": "Which step in counting the right triangles needs practice?",
      "choices": {
        "starting": {
          "label": "Finding the circle",
          "task": "Complete both squares and state the center and radius.",
          "card": "completing-the-square"
        },
        "carelessness": {
          "label": "Listing the lattice points",
          "task": "Solve u² + v² = 25 in integers, including the solutions with a zero."
        },
        "concept": {
          "label": "Using the diameter",
          "task": "Explain why the hypotenuse of a triangle inscribed in this circle is a diameter.",
          "card": "thales-theorem"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Compare your method on the circle x² + y² = 1, whose four lattice points give 4 right triangles."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-mmaths-individual-4": {
    "practiceCard": "distance-midpoint",
    "insight": "A map that preserves distance sends midpoints to midpoints. Look for the two given points whose midpoint is the target.",
    "check": "The image should be √2/2 from all three given images, because the original point is √2/2 from all three corners.",
    "diagnostic": {
      "question": "Which step in locating the image needs practice?",
      "choices": {
        "concept": {
          "label": "Describing the point by distances",
          "task": "Find the distances from (1/2, 1/2) to the three given points.",
          "card": "distance-midpoint"
        },
        "recognition": {
          "label": "Carrying the midpoint across",
          "task": "Explain why only one point lies at distance √2/2 from both ends of a segment of length √2."
        },
        "carelessness": {
          "label": "Averaging the right images",
          "task": "Match f(1, 0) and f(0, 1) with their values before averaging."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that your image point is the same distance from (1, 3), (1, 4) and (2, 3)."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-mmaths-individual-5": {
    "practiceCard": "lcm-common-multiples",
    "insight": "Turn each line into a set of numbers for which the speaker would say it. A statement about what the other person could work out limits the speaker's own number.",
    "check": "Each reply is about the speaker's own number, not the listener's. Test a candidate such as 12 against Cat's \"Yes!\" to see why it fails.",
    "diagnostic": {
      "question": "Which step in following the conversation needs practice?",
      "choices": {
        "concept": {
          "label": "Reading a statement about an LCM",
          "task": "Find two different two-digit numbers that have the same LCM with 12. Then try to do so with 13.",
          "card": "lcm-common-multiples"
        },
        "starting": {
          "label": "Turning \"No\" into a condition",
          "task": "List the two-digit primes whose reversal is a different two-digit prime."
        },
        "recognition": {
          "label": "Using the absolute difference",
          "task": "For the pair 17 and 71, find the number that is equally far from both.",
          "card": "truth-tellers-logic"
        },
        "connect": {
          "label": "Finishing with divisibility by 8",
          "task": "Compute the midpoint of each reversible prime pair and keep the multiples of 8."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Replay the conversation with your pair and check that each speaker would really give each answer."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-mmaths-individual-6": {
    "practiceCard": "unfold-the-bounces",
    "insight": "The three coordinates move independently. Find the least total change in each one before combining them.",
    "check": "Going to the nearer face first costs less: from 4 the total is 4 + 10, not 6 + 10.",
    "diagnostic": {
      "question": "Which step in finding the shortest flight needs practice?",
      "choices": {
        "starting": {
          "label": "Working in one coordinate",
          "task": "On the segment from 0 to 10, find the shortest walk from 4 that visits both ends."
        },
        "concept": {
          "label": "Unfolding the reflections",
          "task": "Replace each bounce by a reflection of the box and draw the resulting straight segment.",
          "card": "unfold-the-bounces"
        },
        "connect": {
          "label": "Combining the three directions",
          "task": "Find the length of a segment whose coordinates change by 14, 13 and 11.",
          "card": "distance-3d"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that your path touches all six faces and compare its squared length with 14² + 13² + 11²."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-mmaths-individual-7": {
    "practiceCard": "forced-entries",
    "insight": "Three terms determine the whole sequence, so the question is how long each start survives before a term becomes negative.",
    "check": "The next term uses the third and second terms from the end, not the last one. In 0, 1, 2, 1 the term after the last 1 is 2 − 1 − 2.",
    "diagnostic": {
      "question": "Which step in extending the sequence needs practice?",
      "choices": {
        "starting": {
          "label": "Solving for the next term",
          "task": "Write the equation for a₄ in terms of a₁ and a₂, then for a₅.",
          "card": "forced-entries"
        },
        "concept": {
          "label": "Limiting the starts",
          "task": "Explain why no term with two later partners can exceed 2, and list the starts that remain.",
          "card": "casework-method"
        },
        "carelessness": {
          "label": "Applying the rule in order",
          "task": "Extend 2, 0, 1 term by term and mark which two terms each new one uses."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Verify your longest sequence by checking every sum aᵢ + aᵢ₊₁ + aᵢ₊₃, then test whether one more term is possible at either end."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-mmaths-individual-8": {
    "practiceCard": "cauchy-schwarz",
    "insight": "After factoring, pair the factors so that each pair has a constant sum. That is the shape Cauchy-Schwarz needs.",
    "check": "Use 6 − x and 8 − x, not x − 6 and x − 8, so that every factor is nonnegative on the interval.",
    "diagnostic": {
      "question": "Which step in finding the maximum needs practice?",
      "choices": {
        "starting": {
          "label": "Factoring the radicands",
          "task": "Factor both quadratics and write each factor with a sign that makes it nonnegative for 1 ≤ x ≤ 6."
        },
        "concept": {
          "label": "Choosing the pairs for Cauchy-Schwarz",
          "task": "Add x − 1 to each of 6 − x and 8 − x. Then do the same with x + 3 and find a pairing with constant sums.",
          "card": "cauchy-schwarz"
        },
        "connect": {
          "label": "Finding where equality holds",
          "task": "Set the two ratios equal and solve the resulting linear equation.",
          "card": "cauchy-schwarz"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Compare your maximum with the value of the expression at x = 13/3."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-mmaths-individual-9": {
    "practiceCard": "cyclic-perpendicular-diagonals",
    "insight": "Perpendicular diagonals make the squares of opposite sides add to the square of the diameter. Combine that with Ptolemy and the power of the intersection point.",
    "check": "The equation has a second root. The diagonals cross inside the circle, so 269/4 − R² must be positive.",
    "diagnostic": {
      "question": "Which step in finding the circumradius needs practice?",
      "choices": {
        "starting": {
          "label": "Relating opposite sides to the diameter",
          "task": "In a circle of radius R, two arcs add to 180°. Show that the squares of their chords add to 4R².",
          "card": "cyclic-perpendicular-diagonals"
        },
        "concept": {
          "label": "Applying Ptolemy",
          "task": "Write ac + bd in terms of the diagonals and express (a + c)² with it.",
          "card": "ptolemys-theorem"
        },
        "recognition": {
          "label": "Bringing in the intersection point",
          "task": "Express the power of P using the distances from the center to the two diagonals.",
          "card": "power-of-a-point"
        },
        "carelessness": {
          "label": "Rejecting the extra root",
          "task": "Substitute both values of R² into 269/4 − R² and interpret the sign."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "With R = 7, check that a + c and b + d are 18 ± √2 and that their sum is 36."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-mmaths-individual-10": {
    "practiceCard": "mobius-inversion",
    "insight": "The switches are settled one at a time from the smallest label, so there is only one set that works. The question is which switches are in it.",
    "check": "The missing switches 1 and 2 matter. Bulb 4 needs its own switch because neither 1 nor 2 exists to turn it on.",
    "diagnostic": {
      "question": "Which step in finding the flipped switches needs practice?",
      "choices": {
        "starting": {
          "label": "Settling switches in order",
          "task": "Decide switches 3 through 12 one at a time and record which are flipped."
        },
        "recognition": {
          "label": "Spotting the pattern",
          "task": "Compare the flipped odd labels up to 25 with the odd squarefree numbers."
        },
        "concept": {
          "label": "Inverting the divisor sum",
          "task": "Add imaginary switches 1 and 2, write the divisor sum for bulb n modulo 2, and invert it.",
          "card": "mobius-inversion"
        },
        "carelessness": {
          "label": "Counting squarefree labels",
          "task": "Count odd squarefree numbers up to 50, then up to 200, removing multiples of 9, 25, 49, 121 and 169."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Compare your set for labels 3 through 12 with the one you get by settling the switches in order: 3, 4, 5, 7, 11, 12."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-mmaths-individual-11": {
    "practiceCard": "uniform-overcount",
    "insight": "Slide the polygon around the circle. The collection changes only when vertices cross division points, and at that moment each such vertex has a free choice.",
    "check": "At a crossing position the two choices where every vertex moves the same way are the collections just before and just after it.",
    "diagnostic": {
      "question": "Which step in counting the collections needs practice?",
      "choices": {
        "starting": {
          "label": "Turning the polygon",
          "task": "For m = 4, describe which arcs are used just before and just after a vertex reaches a division point."
        },
        "concept": {
          "label": "Counting vertices on division points",
          "task": "Find how many vertices of a regular 10-gon can be on division points at once, and explain the role of gcd(10, 12)."
        },
        "carelessness": {
          "label": "Removing repeats",
          "task": "For m = 3, list all 2³ choices at one crossing position and mark those that also come from a nearby position.",
          "card": "uniform-overcount"
        },
        "connect": {
          "label": "Treating m = 12 separately",
          "task": "Explain why the regular 12-gon gives one collection even though every vertex has two arcs."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Test your method on m = 4, which should give 45 collections."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-mmaths-individual-12": {
    "practiceCard": "power-of-a-point",
    "insight": "The tangent at T and the two secants through Q give three pairs of similar triangles. Multiplying their ratios removes Q from the problem.",
    "check": "D is the foot of the altitude, so BD and DC come from the right triangles. The bisector condition is only that MB = MC.",
    "diagnostic": {
      "question": "Which step in reducing the tangency condition needs practice?",
      "choices": {
        "starting": {
          "label": "Using the tangent from Q",
          "task": "Name the triangle similar to QAT that contains B, and write the ratio of sides.",
          "card": "power-of-a-point"
        },
        "concept": {
          "label": "Eliminating Q",
          "task": "Write all three ratios at Q and multiply them so that QT, QB and QC cancel.",
          "card": "triangle-similarity"
        },
        "recognition": {
          "label": "Using D on two chords",
          "task": "Show that BD/DC equals TB/TC when M is the midpoint of arc BC.",
          "card": "angle-bisector-circumcircle"
        },
        "connect": {
          "label": "Reducing to BC²",
          "task": "Express BD, DC and MB² in terms of x = BC² and the sides 6 and 8.",
          "card": "law-of-cosines"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that your value of BC² is about 54.70 and satisfies 9x² − 392x − 5488 = 0."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-bmt-algebra-1": {
    "practiceCard": "linear-elimination",
    "insight": "A point on a graph satisfies its equation. After substituting, look for a combination that is already a multiple of a + b.",
    "check": "Solving for both variables gives a = 7/8 and b = 11/8, which should satisfy both original equations.",
    "diagnostic": {
      "question": "Which step in using the intersection point needs practice?",
      "choices": {
        "starting": {
          "label": "Substituting the point",
          "task": "Replace x by a − 1 and y by b − 1 in both equations."
        },
        "carelessness": {
          "label": "Collecting terms",
          "task": "Expand 4(a − 1) + 5(b − 1) = b and move every variable to one side.",
          "card": "linear-elimination"
        },
        "recognition": {
          "label": "Reading off the sum",
          "task": "Before solving for a and b separately, compare each equation with a multiple of a + b."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check your answer with a = 7/8 and b = 11/8 in both equations."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-bmt-algebra-2": {
    "practiceCard": "substitute-repeated-block",
    "insight": "The product of the two left sides involves only xy and its reciprocal, so there is no need to find x and y.",
    "check": "The product has four terms. The two middle ones are both 1.",
    "diagnostic": {
      "question": "Which step in finding the product needs practice?",
      "choices": {
        "recognition": {
          "label": "Choosing to multiply",
          "task": "Expand (x + 1/y)(y + 1/x) and collect the terms."
        },
        "concept": {
          "label": "Solving p + 1/p = 2",
          "task": "Clear the fraction and factor the quadratic.",
          "card": "substitute-repeated-block"
        },
        "carelessness": {
          "label": "Confirming real solutions",
          "task": "Use xy = 1 to replace 1/y by x in the first equation and find x."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check your answer with x = 3/2 and y = 2/3 in both equations."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-bmt-algebra-3": {
    "practiceCard": "time-per-leg",
    "insight": "Follow the bike. It goes forward, back at walking speed, then forward again, and the two forward rides are equal by symmetry.",
    "check": "The time to close the gap uses the sum of the two walking speeds, because Viraj and Jonathan walk toward each other.",
    "diagnostic": {
      "question": "Which step in following the three travelers needs practice?",
      "choices": {
        "starting": {
          "label": "Drawing the first two legs",
          "task": "Mark everyone's position when the first ride ends and when Viraj meets Jonathan.",
          "card": "time-per-leg"
        },
        "concept": {
          "label": "Closing the gap",
          "task": "Two people 28t miles apart walk toward each other at 7 mph each. Find the time and the meeting point.",
          "card": "several-rates"
        },
        "recognition": {
          "label": "Comparing the two rides",
          "task": "Explain why Jessica and Jonathan must spend equal times on the bike."
        },
        "connect": {
          "label": "Averaging over the trip",
          "task": "Divide Jonathan's total distance by the total time, not the mean of the two speeds.",
          "card": "average-speed"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Use t = 1 hour and check that Jessica also covers 56 miles in 4 hours."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-bmt-algebra-4": {
    "practiceCard": "linear-recurrence",
    "insight": "A sum of two geometric sequences obeys a recurrence whose two coefficients are the sum and product of the ratios.",
    "check": "The pattern 1, 12, 124, 1248 invites the guess 12496, 124992. The recurrence is what proves it.",
    "diagnostic": {
      "question": "Which step in extending the sequence needs practice?",
      "choices": {
        "concept": {
          "label": "Writing the recurrence",
          "task": "Show that uⁿ and vⁿ both satisfy tₙ₊₂ = (u + v)tₙ₊₁ − uv tₙ, and so does any sum of multiples of them.",
          "card": "linear-recurrence"
        },
        "starting": {
          "label": "Finding the coefficients",
          "task": "Use the four given terms to write two linear equations for p and q."
        },
        "carelessness": {
          "label": "Computing c₅ and c₆",
          "task": "Apply the recurrence twice, keeping the minus sign on the second term."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check your answer with the ratios 10 and 2: find the two first terms and compute c₆ directly."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-bmt-algebra-5": {
    "practiceCard": "vietas-general",
    "insight": "Write the condition and the target with the elementary symmetric sums. The target turns out to be a multiple of what the condition gives.",
    "check": "The case a = 0 also makes the cube sum zero, but then the three roots are not distinct.",
    "diagnostic": {
      "question": "Which step in using the condition on the roots needs practice?",
      "choices": {
        "starting": {
          "label": "Reading the symmetric sums",
          "task": "Write r + s + t, rs + st + tr and rst with their signs.",
          "card": "vietas-general"
        },
        "concept": {
          "label": "Expressing the cube sum",
          "task": "Write p₃ = e₁³ − 3e₁e₂ + 3e₃ and substitute.",
          "card": "newtons-sums"
        },
        "connect": {
          "label": "Rewriting the target",
          "task": "Expand (r − s)² + (s − t)² + (t − r)² in terms of e₁ and e₂."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Solve a² + 3a = 3 for one value of a and check numerically that the target is 6."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-bmt-algebra-6": {
    "practiceCard": "floor-basics",
    "insight": "Write n as m² + r. Both sides are then m plus a small correction that depends only on how r compares with m.",
    "check": "The problem allows negative n, so show that no negative integer works before counting the positive ones.",
    "diagnostic": {
      "question": "Which step in solving the equation needs practice?",
      "choices": {
        "starting": {
          "label": "Placing n between squares",
          "task": "Write n = m² + r and state the floor and ceiling of √n for 1 ≤ r ≤ 2m.",
          "card": "floor-basics"
        },
        "concept": {
          "label": "Splitting the remainder",
          "task": "For m = 5, compute both sides for r = 1 through 10 and find the exception.",
          "card": "casework-method"
        },
        "recognition": {
          "label": "Handling negative values",
          "task": "Put n = −k and move the minus signs through the floor and ceiling."
        },
        "carelessness": {
          "label": "Counting the exceptions",
          "task": "Count squares up to 2026 and numbers m(m + 1) up to 2026."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Test the claim for n from 1 to 12. The failures should be 1, 2, 4, 6, 9 and 12."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-bmt-algebra-7": {
    "practiceCard": "finite-differences",
    "insight": "The constant term is f(0), the value just before the three given ones. Finite differences connect four consecutive values of a cubic.",
    "check": "Every triple of digits is allowed. The polynomial may have non-integer coefficients.",
    "diagnostic": {
      "question": "Which step in summing the constant terms needs practice?",
      "choices": {
        "concept": {
          "label": "Linking four consecutive values",
          "task": "Compute the third difference of x³ at x = 0, 1, 2, 3 and explain why lower-degree terms do not affect it.",
          "card": "finite-differences"
        },
        "starting": {
          "label": "Counting the polynomials",
          "task": "Explain why each triple of values comes from exactly one monic cubic."
        },
        "connect": {
          "label": "Averaging over the digits",
          "task": "Find the average of 3f(1) − 3f(2) + f(3) − 6 when each value is uniform on 0 to 9."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Test your formula for the constant term on f(x) = x³, whose values 1, 8 and 27 give 0."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-bmt-algebra-8": {
    "practiceCard": "cauchy-schwarz",
    "insight": "The radicands do not add to a multiple of a + b + c. Give them weights first so that they do.",
    "check": "The unweighted bound √(3(5a + 4b + 6c)) is not constant, so it does not give a maximum.",
    "diagnostic": {
      "question": "Which step in bounding the sum of roots needs practice?",
      "choices": {
        "recognition": {
          "label": "Choosing the weights",
          "task": "Find u, v, w so that the coefficients of a, b and c in the weighted sum are equal."
        },
        "concept": {
          "label": "Applying Cauchy-Schwarz with weights",
          "task": "Write each root as (1/√u) · √(u · radicand) and apply the inequality.",
          "card": "cauchy-schwarz"
        },
        "connect": {
          "label": "Finding the equality case",
          "task": "Set 2√(a + 2b) = √(2b + 3c) = √(3c + 4a) with a + b + c = 1 and solve."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Evaluate the expression at (3/25, 6/25, 16/25). It should be √15, about 3.873."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-bmt-algebra-9": {
    "practiceCard": "comparing-coefficients",
    "insight": "Look for a quadratic solution first, because x² + ax + b is itself quadratic. Its powers then turn out to be the only solutions.",
    "check": "The inequality is strict. When (a − 1)² = 4b the polynomial has one repeated root.",
    "diagnostic": {
      "question": "Which step in classifying the polynomials needs practice?",
      "choices": {
        "starting": {
          "label": "Finding a quadratic solution",
          "task": "Put P(x) = x² + ux + v and compare coefficients on both sides.",
          "card": "comparing-coefficients"
        },
        "concept": {
          "label": "Proving there are no others",
          "task": "Suppose two monic solutions of the same degree differ by R. Compare the degrees on both sides.",
          "card": "proving-uniqueness"
        },
        "recognition": {
          "label": "Turning real roots into a condition",
          "task": "Write the condition for x² + (a − 1)x + b to have two distinct real roots.",
          "card": "quadratic-formula"
        },
        "carelessness": {
          "label": "Counting the pairs",
          "task": "For k = a − 1, count the b with 4b < k², and find where the cap b ≤ 200 takes over."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check your quadratic with a = 3 and b = 0 by expanding both sides."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-bmt-algebra-10": {
    "practiceCard": "geometric-series",
    "insight": "The good numbers form a set made of two smaller copies of itself. Find the gap between the copies, and the area satisfies a linear equation.",
    "check": "The triangle over a gap of length g has height g/2, because the farthest point is in the middle.",
    "diagnostic": {
      "question": "Which step in finding the area needs practice?",
      "choices": {
        "starting": {
          "label": "Finding the largest good fraction",
          "task": "Sum the binary fraction 0.101010… and compare it with 1.",
          "card": "geometric-series"
        },
        "concept": {
          "label": "Splitting by the first digits",
          "task": "Describe the good fractions that begin 0.0 and those that begin 0.10 as scaled copies of the whole set.",
          "card": "name-the-whole-expression"
        },
        "recognition": {
          "label": "Turning gaps into area",
          "task": "Sketch f over a gap of length g and find the area under it."
        },
        "carelessness": {
          "label": "Adding the gaps in [0, 2]",
          "task": "Find every gap of the good numbers between 2/3 and 2."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check your description with f(3/2) = 1/6 from the problem, which comes from the gap between 4/3 and 2."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-bmt-discrete-math-1": {
    "practiceCard": "forced-entries",
    "insight": "A card whose symbol disappears was certainly flipped. Then count how many letters are showing before and after.",
    "check": "The B at the end is not the original B. It is on the back of card 1 or card 2.",
    "diagnostic": {
      "question": "Which step in tracking the flipped cards needs practice?",
      "choices": {
        "starting": {
          "label": "Finding the forced flips",
          "task": "List the symbols in the first row that are missing from the second row.",
          "card": "forced-entries"
        },
        "recognition": {
          "label": "Counting letters and numbers",
          "task": "If two number cards are flipped, find how many letter cards must be flipped to keep two letters showing."
        },
        "carelessness": {
          "label": "Questioning the repeated symbols",
          "task": "Decide whether the B in the second row can be the same side as the B in the first row."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Write a possible back for every card and check that your flips turn the first row into the second."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-bmt-discrete-math-2": {
    "practiceCard": "exponent-tracking",
    "insight": "In a perfect square the lone prime has to appear a second time, so it divides one of the sums.",
    "check": "Check the remaining factor too: after 34 · 17 the other sum must be twice a square.",
    "diagnostic": {
      "question": "Which step in filling the boxes needs practice?",
      "choices": {
        "concept": {
          "label": "Using the perfect square",
          "task": "Explain why the prime in the last box must divide one of the two sums.",
          "card": "exponent-tracking"
        },
        "starting": {
          "label": "Listing possible sums",
          "task": "Find the smallest and largest sum of two of the numbers, and list the even multiples of each prime in that range."
        },
        "carelessness": {
          "label": "Testing each candidate",
          "task": "For each prime, look for two other numbers with the needed sum and compute the other sum.",
          "card": "casework-method"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Square your answer and factor it. It should be 34 · 32 · 17."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-bmt-discrete-math-3": {
    "practiceCard": "bijection-method",
    "insight": "Take the sum out of the set. What remains adds to zero, and zero-sum subsets of these six numbers are easy to describe.",
    "check": "The empty set counts as a zero-sum subset. It gives the six one-element sets.",
    "diagnostic": {
      "question": "Which step in counting the sumptuous sets needs practice?",
      "choices": {
        "recognition": {
          "label": "Removing the sum",
          "task": "If the set contains its own sum s, find the sum of the other elements.",
          "card": "bijection-method"
        },
        "concept": {
          "label": "Describing zero-sum subsets",
          "task": "Show that a zero-sum subset of {±1, ±2, ±4} is a union of opposite pairs."
        },
        "carelessness": {
          "label": "Choosing the extra element",
          "task": "For a zero-sum subset with one opposite pair, count the elements that can be added.",
          "card": "constructive-counting"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Test your method on {−2, −1, 1, 2}, which has 8 sumptuous subsets."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-bmt-discrete-math-4": {
    "practiceCard": "bijection-method",
    "insight": "From any vertex the three edges are the three directions. A walk is a word in x, y, z, and the edge rule forbids equal neighbors.",
    "check": "Returning needs every direction an even number of times, not only an even number of moves.",
    "diagnostic": {
      "question": "Which step in counting the walks needs practice?",
      "choices": {
        "starting": {
          "label": "Encoding the walk",
          "task": "Write a closed walk of length 4 as a word in x, y, z and mark where the same edge would be reused.",
          "card": "bijection-method"
        },
        "recognition": {
          "label": "Finding the letter counts",
          "task": "List the ways to split 6 into three even counts and rule out those with a 4 or a 6."
        },
        "concept": {
          "label": "Forbidding equal neighbors",
          "task": "Count arrangements of xxyyzz in which the two x's are adjacent, then those with two given pairs adjacent.",
          "card": "pie"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check your method on 4 moves. The words are xyxy and its relatives, 6 in all."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-bmt-discrete-math-5": {
    "practiceCard": "euclidean-algorithm",
    "insight": "Think about the unhelpful answer 1. It rules out only numbers that share a factor with the guess, and large primes can never share a guess.",
    "check": "The final guess must be the secret number itself, so ruling out every other number is not yet a win.",
    "diagnostic": {
      "question": "Which step in finding the number of guesses needs practice?",
      "choices": {
        "concept": {
          "label": "Following the answer 1",
          "task": "After the guess 22 is answered with 1, list the primes that are ruled out.",
          "card": "euclidean-algorithm"
        },
        "recognition": {
          "label": "Counting the primes that need separate guesses",
          "task": "Explain why no number up to 40 is a multiple of two of the primes 11, 13, 17, 19, 23, 29, 31 and 37. Then do the same for 5 or 7 with one of them."
        },
        "connect": {
          "label": "Matching the bound",
          "task": "Choose nine guesses so that the answer 1 each time leaves only one possible number.",
          "card": "bound-and-construct"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Play the smaller game with numbers 1 to 6, where three guesses are enough and two are not."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-bmt-discrete-math-6": {
    "practiceCard": "pie",
    "insight": "The last draw can be fixed first. Then ask for the chance that some of its cards never appeared.",
    "check": "Missing two given cards in one draw has probability 4/20, not (1/2)², because cards are drawn without replacement.",
    "diagnostic": {
      "question": "Which step in finding the probability needs practice?",
      "choices": {
        "starting": {
          "label": "Fixing the last draw",
          "task": "Explain why the answer does not depend on which three cards come last."
        },
        "concept": {
          "label": "Setting up inclusion-exclusion",
          "task": "Let Eᵢ be the event that card i is never noted. Write the probability of no Eᵢ.",
          "card": "pie"
        },
        "carelessness": {
          "label": "Missing several cards at once",
          "task": "Count the 3-card draws from 6 that avoid one, two and three given cards.",
          "card": "basic-probability"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Compare your answer with 0.648875, the decimal value."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-bmt-discrete-math-7": {
    "practiceCard": "number-of-divisors",
    "insight": "Each prime contributes a factor between 5/2 and 4 to the ratio, and that fixes the number of primes.",
    "check": "Compare the four candidates as sizes. The smallest exponent sum happens to win here because 2¹² is much larger than 3⁴.",
    "diagnostic": {
      "question": "Which step in finding the least number needs practice?",
      "choices": {
        "starting": {
          "label": "Writing the ratio",
          "task": "Express d(n⁴)/d(n) as a product over the exponents of n.",
          "card": "number-of-divisors"
        },
        "recognition": {
          "label": "Bounding the number of primes",
          "task": "Find the smallest and largest possible value of (4e + 1)/(e + 1) for e ≥ 1."
        },
        "concept": {
          "label": "Solving for the exponents",
          "task": "Expand the equation in a and b, move everything to one side and factor.",
          "card": "sfft"
        },
        "carelessness": {
          "label": "Comparing the candidates",
          "task": "Compare 2²⁶ · 3²⁰ with 2³⁸ · 3¹⁶ by dividing one by the other."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that 105 · 81 = 15 · 27 · 21 and explain which exponents this verifies."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-bmt-discrete-math-8": {
    "practiceCard": "restricted-sequences",
    "insight": "Only the newest column matters. Record its colors only as equal or different, and record which of its cells can be reached.",
    "check": "A path may move to the left and come back. That gives nothing new, because the reachable cells of a column are settled by the columns before it and the step inside it.",
    "diagnostic": {
      "question": "Which step in counting the colorings needs practice?",
      "choices": {
        "starting": {
          "label": "Testing two columns",
          "task": "List what can happen when the first column is red over green and the second is any pair of colors."
        },
        "concept": {
          "label": "Choosing the states",
          "task": "Explain why three types of column are enough.",
          "card": "restricted-sequences"
        },
        "recognition": {
          "label": "Finding the transitions",
          "task": "For each type, sort the nine possible next columns into the three types or a dead end.",
          "card": "recursive-counting"
        },
        "carelessness": {
          "label": "Running the recurrence",
          "task": "Compute the second triple and check that it adds to 72."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check the 2 × 2 case by counting the 81 colorings directly. There should be 72 that work."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-bmt-discrete-math-9": {
    "practiceCard": "modular-inverse",
    "insight": "The identity 1/6 + 1/3 + 1/2 = 1 says that n = −1 is a solution. Measure other exponents from there.",
    "check": "The class n ≡ 1 (mod 4) is not empty. It has one solution in every 100 consecutive integers.",
    "diagnostic": {
      "question": "Which step in solving the congruence needs practice?",
      "choices": {
        "starting": {
          "label": "Working modulo 5",
          "task": "Tabulate 2ⁿ, 3ⁿ and 6ⁿ modulo 5 for n from 0 to 3."
        },
        "recognition": {
          "label": "Using the exponent −1",
          "task": "Evaluate 6⁻¹ + 3⁻¹ + 2⁻¹ − 1 as fractions and explain what it says for n ≡ −1 (mod 100).",
          "card": "modular-inverse"
        },
        "concept": {
          "label": "Expanding fourth powers",
          "task": "Write 16, 81 and 1296 as 1 plus a multiple of 5 and expand the kth powers up to the square term.",
          "card": "binomial-theorem"
        },
        "carelessness": {
          "label": "Handling n ≡ 1 (mod 4)",
          "task": "Reduce f(4k + 1) modulo 25 and solve for k, then lift to 125."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check n = 3, where the value is 250, and n = 7, where it is 282250."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-bmt-discrete-math-10": {
    "practiceCard": "monovariant",
    "insight": "Look only at the leftmost switch that changes. It always goes from on to off, just like the leading digit of a binary number that is decreasing.",
    "check": "Splitting the row into two equal halves gives a bound that cannot be reached. Leaving one switch out of both blocks gives the right one.",
    "diagnostic": {
      "question": "Which step in bounding the number of moves needs practice?",
      "choices": {
        "starting": {
          "label": "Trying short rows",
          "task": "Find the largest number of moves for 2, 3 and 4 switches. The values are 1, 2 and 4."
        },
        "concept": {
          "label": "Finding a decreasing quantity",
          "task": "Read the row as a binary number and explain why a move always lowers it.",
          "card": "monovariant"
        },
        "recognition": {
          "label": "Improving the bound",
          "task": "Use one number for the left part and one for the right part, and check that every move lowers at least one of them."
        },
        "connect": {
          "label": "Reaching the bound",
          "task": "For 4 switches, start with on, on, off, off and find 4 moves that each lower the total by 1.",
          "card": "bound-and-construct"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Compare your formula with the values 1, 4 and 10 for 2, 4 and 6 switches."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-bmt-geometry-1": {
    "practiceCard": "area-by-pieces",
    "insight": "The width is removed on both sides, so each dimension of the opening is a full inch smaller.",
    "check": "Compare with 0.5 times the average of the outer and inner perimeters, 40 and 36.",
    "diagnostic": {
      "question": "Which step in finding the area of the frame needs practice?",
      "choices": {
        "starting": {
          "label": "Finding the opening",
          "task": "Mark the 0.5-inch width on all four sides and write the dimensions of the unshaded rectangle."
        },
        "concept": {
          "label": "Subtracting areas",
          "task": "Write the shaded area as a difference of two rectangles.",
          "card": "area-by-pieces"
        },
        "carelessness": {
          "label": "Multiplying decimals",
          "task": "Compute 13.3 · 6.7 as (10 + 3.3)(10 − 3.3)."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Split the frame into four strips without counting a corner twice, and compare the total."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-bmt-geometry-2": {
    "practiceCard": "casework-method",
    "insight": "The right angle can be at any of the three vertices, including the one opposite the side of length 2.",
    "check": "The distance is to the line BC, so when the angle at B or C is right the distance is a leg.",
    "diagnostic": {
      "question": "Which step in listing the right triangles needs practice?",
      "choices": {
        "starting": {
          "label": "Placing the right angle",
          "task": "Draw one triangle for each possible position of the right angle, with BC = 2 and height 1.",
          "card": "casework-method"
        },
        "concept": {
          "label": "Using the altitude to the hypotenuse",
          "task": "For the right angle at A, compare the altitude with half the hypotenuse.",
          "card": "right-triangle-altitude"
        },
        "carelessness": {
          "label": "Adding squares of lengths",
          "task": "Compute AC² in each case and check that the three values are different.",
          "card": "pythagorean-theorem"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Put B at (0, 0) and C at (2, 0) and let A = (t, 1). Find each t that gives a right angle."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-bmt-geometry-3": {
    "practiceCard": "pythagorean-theorem",
    "insight": "The center, the house and Justin's end point form a right triangle whose hypotenuse is a radius.",
    "check": "The question asks for the diameter, not the radius.",
    "diagnostic": {
      "question": "Which step in finding the diameter needs practice?",
      "choices": {
        "starting": {
          "label": "Drawing the walks",
          "task": "Mark the center, the house and both end points, and label the distances walked."
        },
        "concept": {
          "label": "Writing the right triangle",
          "task": "Express the three sides of the triangle in terms of r and apply the Pythagorean theorem.",
          "card": "pythagorean-theorem"
        },
        "carelessness": {
          "label": "Solving for r",
          "task": "Expand (r − 18)² + 576 = r² and cancel r²."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Extend Justin's path to a full chord and use the two parts of the diameter through the house: 18(2r − 18) = 24²."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-bmt-geometry-4": {
    "practiceCard": "equilateral-triangle-facts",
    "insight": "By symmetry only one of the six small triangles matters, and in it only two altitudes are close.",
    "check": "At the best point the distances to the two altitudes are equal. Both are 1/6.",
    "diagnostic": {
      "question": "Which step in finding the farthest point needs practice?",
      "choices": {
        "starting": {
          "label": "Reducing by symmetry",
          "task": "Draw the three altitudes and label the sides and angles of one of the six small triangles.",
          "card": "equilateral-triangle-facts"
        },
        "concept": {
          "label": "Comparing two distances",
          "task": "Find the points of the small triangle that are equally far from OA and OM.",
          "card": "bisector-closer-region"
        },
        "carelessness": {
          "label": "Computing the distance",
          "task": "In triangle OMX with a right angle at M and a 30° angle at O, find MX.",
          "card": "special-right-triangles"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Put M at the origin and AB on the x-axis, and maximize the smaller of the two distances along AM."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-bmt-geometry-5": {
    "practiceCard": "thales-theorem",
    "insight": "Write the radius twice, once from A and once from B. The unknown diameter cancels when the two are combined.",
    "check": "Finding the diameter first gives 14 + 2√211. It is not needed.",
    "diagnostic": {
      "question": "Which step in finding the small radius needs practice?",
      "choices": {
        "starting": {
          "label": "Finding the right angles",
          "task": "Mark the angles at C and D that stand on the diameter AB.",
          "card": "thales-theorem"
        },
        "concept": {
          "label": "Expressing the tangency",
          "task": "Drop perpendiculars from the small center to AC and BD and write each as a distance times a sine.",
          "card": "tangent-facts"
        },
        "connect": {
          "label": "Eliminating the diameter",
          "task": "From r = 18x/d and r = 28(d − x)/d, add r/18 and r/28."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Use similar triangles in place of sines: the small right triangle at A is similar to triangle ABC."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-bmt-geometry-6": {
    "practiceCard": "circular-segment",
    "insight": "Describe the chord by its midpoint. A chord misses the triangle when all three vertices lie on the center's side of it.",
    "check": "P may be outside the triangle even when the chord meets the triangle, so the area ratio of triangle to circle is not the answer.",
    "diagnostic": {
      "question": "Which step in finding the region for P needs practice?",
      "choices": {
        "starting": {
          "label": "Drawing a chord from its midpoint",
          "task": "Draw OP and the chord perpendicular to it at P, for P close to the center and for P close to the circle."
        },
        "concept": {
          "label": "Locating the boundary",
          "task": "Suppose the chord passes through vertex A. Find the locus of its midpoint P."
        },
        "carelessness": {
          "label": "Adding the area",
          "task": "Find the area of the part of a circle of radius 1/2 through O that lies within 60° of its diameter from O.",
          "card": "circular-segment"
        },
        "connect": {
          "label": "Turning area into probability",
          "task": "Combine the six equal pieces and divide by the area of the large circle.",
          "card": "geometric-probability"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Compare your answer with the decimal 0.7067."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-bmt-geometry-7": {
    "practiceCard": "space-diagonal",
    "insight": "The base circle is tilted, so it reaches less than r in the x-direction. Find that reach from the angle between the axis and the x-axis.",
    "check": "Check the 3 and 6 directions as well: the circle reaches less than 1.5 and less than 3 from its center.",
    "diagnostic": {
      "question": "Which step in finding the cone needs practice?",
      "choices": {
        "starting": {
          "label": "Locating the center of the base",
          "task": "Use the tangency to x = 0 and x = 2 to find the x-coordinate of the center, then the height of the cone.",
          "card": "space-diagonal"
        },
        "concept": {
          "label": "Measuring a tilted circle",
          "task": "A circle has a plane tilted so that its normal makes angle α with the x-axis. Show that it reaches r sin α in the x-direction.",
          "card": "vector-projection"
        },
        "carelessness": {
          "label": "Computing the volume",
          "task": "Keep r² as a fraction and substitute it into the cone formula.",
          "card": "prism-pyramid-volumes"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check your r with the y-direction: the reach r√40/7 must be at most 3/2."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-bmt-geometry-8": {
    "practiceCard": "symmedian-lemoine",
    "insight": "C is the meeting point of two tangents at Q and R. In triangle PQR that makes PC a symmedian.",
    "check": "The angle at C between the tangents is the exterior angle, 180° − ∠ACB.",
    "diagnostic": {
      "question": "Which step in locating N needs practice?",
      "choices": {
        "recognition": {
          "label": "Recognizing the symmedian",
          "task": "In triangle PQR, draw the tangents to its circumcircle at Q and R and name the line from P to their intersection.",
          "card": "symmedian-lemoine"
        },
        "concept": {
          "label": "Placing N on the arc",
          "task": "Explain why the bisector of angle QPR meets the circle at the midpoint of arc QR.",
          "card": "inscribed-angle-theorem"
        },
        "carelessness": {
          "label": "Chasing the last angles",
          "task": "With ∠ACB = γ, find ∠QIC and then the base angles of triangle IQN.",
          "card": "angle-chasing"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Test your relation on γ = 20°: the angle CNQ should be 95°."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-bmt-geometry-9": {
    "practiceCard": "power-of-a-point",
    "insight": "Both given distances end at tangency points on the same circle. The power of A with respect to that circle connects them.",
    "check": "The equation for a and b factors. The factor 3a + b has no positive solution.",
    "diagnostic": {
      "question": "Which step in relating the circles needs practice?",
      "choices": {
        "starting": {
          "label": "Using the power of A",
          "task": "Let line AD meet ω₄ again. Use similar triangles at D to write the second length as a fraction of AD.",
          "card": "power-of-a-point"
        },
        "concept": {
          "label": "Finding the radius of ω₄",
          "task": "Apply the Descartes theorem to the curvatures −1/R, 1/a, 1/b and 1/r.",
          "card": "descartes-circle-theorem"
        },
        "recognition": {
          "label": "Finding the ratio of the radii",
          "task": "Equate the two expressions for the power of A and factor the quadratic in a/b."
        },
        "connect": {
          "label": "Fixing the scale",
          "task": "Place A at the origin, find the center of ω₄ in terms of r, and compute the power directly.",
          "card": "arbelos"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check your result with a = 7 and b = 1: the ratio AD² : AE² should be 13 : 10."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-bmt-geometry-10": {
    "practiceCard": "tangent-facts",
    "insight": "Everything can be written with AP and the angle at A. The condition AP = PT gives TE from a right triangle.",
    "check": "Split the quadrilateral along BC. T and P are on opposite sides of BC, so the two areas add.",
    "diagnostic": {
      "question": "Which step in finding the triangle needs practice?",
      "choices": {
        "starting": {
          "label": "Marking the right angles and radii",
          "task": "Label BP, BD, CP and CE and mark the right angles at D and E.",
          "card": "tangent-facts"
        },
        "concept": {
          "label": "Using AP = PT",
          "task": "In right triangle PET find TE in terms of x = AP.",
          "card": "pythagorean-theorem"
        },
        "recognition": {
          "label": "Relating x and the angle at A",
          "task": "Write the law of cosines in triangle ABP with AB = (x + 4)cos α.",
          "card": "law-of-cosines"
        },
        "connect": {
          "label": "Finding the area",
          "task": "Use the parallel lines BC and DT to find the area of triangle BCT without coordinates."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check the triangle with AB = 10, BC = 10√3 and AC = 20: B should be 14 from P."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-pumac-division-a-algebra-1": {
    "practiceCard": "factor-pair-counting",
    "insight": "Each product pairs one of a, c with one of b, d, so the sum factors. The wanted value f(1) is the sum of the same two factors.",
    "check": "Swapping the two factors gives the same value of f(1), so there are three values, not six.",
    "diagnostic": {
      "question": "Which step in finding the values of f(1) needs practice?",
      "choices": {
        "recognition": {
          "label": "Factoring the condition",
          "task": "Group ab + ad and cb + cd, and take out the common factor."
        },
        "concept": {
          "label": "Listing factor pairs",
          "task": "Write 20 as a product of two positive integers in every way.",
          "card": "factor-pair-counting"
        },
        "carelessness": {
          "label": "Counting distinct values",
          "task": "Add the two factors in each pair and remove repeats."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Give a, b, c, d for each of the three values and check the condition."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-pumac-division-a-algebra-2": {
    "practiceCard": "comparing-coefficients",
    "insight": "A cubic has a half-turn symmetry about its inflection point. A linear function that commutes with it must be that half-turn, so the inflection point lies on y = x.",
    "check": "The slope satisfies m³ = m. The value m = 0 is the constant case that the corrected wording excludes.",
    "diagnostic": {
      "question": "Which step in using f(g(x)) = g(f(x)) needs practice?",
      "choices": {
        "starting": {
          "label": "Writing g(x) = mx + k",
          "task": "Substitute it on both sides and compare the x³ coefficients."
        },
        "concept": {
          "label": "Comparing the x² coefficients",
          "task": "Find k for each possible slope m.",
          "card": "comparing-coefficients"
        },
        "timing": {
          "label": "Finding c quickly",
          "task": "Evaluate both sides at the point that g leaves fixed instead of comparing constant terms."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Move the origin to the inflection point and explain why the shifted cubic is odd."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-pumac-division-a-algebra-3": {
    "practiceCard": "complex-basics",
    "insight": "Work with averages over the endpoints. The squares of the two turning factors cancel, so the average of the squares depends only on the average one level down.",
    "check": "L₂ is {(3 + i)/2, (3 − i)/2}, with squares adding to 4, and the formula gives 2(1 + 1) = 4.",
    "diagnostic": {
      "question": "Which step in building the tree in the complex plane needs practice?",
      "choices": {
        "starting": {
          "label": "Writing a turn as multiplication",
          "task": "Show that a branch turned 45° and shortened by √2 is the old one times (1 ± i)/2.",
          "card": "complex-basics"
        },
        "recognition": {
          "label": "Splitting the tree at the first branch",
          "task": "Write every endpoint of T₍ₙ₎ from an endpoint of T₍ₙ₋₁₎.",
          "card": "recursive-counting"
        },
        "concept": {
          "label": "Expanding (1 + uℓ)²",
          "task": "Average the three terms over both values of u."
        },
        "carelessness": {
          "label": "Counting endpoints",
          "task": "Find how many endpoints L₁₀ has, and multiply the average by it."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "List the four endpoints of T₃ and add their squares directly."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-pumac-division-a-algebra-4": {
    "practiceCard": "sin-cos-ap-sum",
    "insight": "The right side ½ is exactly the constant in the formula for a sum of cosines, so one sine must vanish.",
    "check": "At θ = 0 and θ = 2π the formula divides by zero. Check those two values in the original sum.",
    "diagnostic": {
      "question": "Which step in solving the cosine equation needs practice?",
      "choices": {
        "recognition": {
          "label": "Recognizing the sum",
          "task": "Multiply 1/2 + cos θ + … + cos nθ by 2 sin(θ/2) and telescope.",
          "card": "sin-cos-ap-sum"
        },
        "concept": {
          "label": "Solving the sine equation",
          "task": "List the values of θ in [0, 2π] with sin(4049θ/2) = 0."
        },
        "carelessness": {
          "label": "Checking the endpoints",
          "task": "Evaluate the original left side at θ = 0 and θ = 2π."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Solve the same equation with 2 in place of 2024 and check the four solutions."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-pumac-division-a-algebra-5": {
    "practiceCard": "name-the-whole-expression",
    "insight": "Each cleared equation has a product with one square and a multiple of abc. Naming abc makes all three products known in terms of one number.",
    "check": "The three products multiply to 6(abc)³. Do not lose the factors 2 and 3.",
    "diagnostic": {
      "question": "Which step in solving the cyclic system needs practice?",
      "choices": {
        "starting": {
          "label": "Clearing denominators",
          "task": "Multiply the first equation by ab, and do the same with the other two."
        },
        "recognition": {
          "label": "Naming the shared product",
          "task": "Put t = abc and write each squared product in terms of t.",
          "card": "name-the-whole-expression"
        },
        "concept": {
          "label": "Solving the cubic",
          "task": "Look for a rational root of 12t³ − 11t² + 6t − 1.",
          "card": "rational-root-theorem"
        },
        "connect": {
          "label": "Recovering the variables",
          "task": "Divide ab², bc² and a²c by abc to compare a, b and c."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check the solution a = b = 2c, c³ = 1/16 in the first original equation."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-pumac-division-a-algebra-6": {
    "practiceCard": "linear-recurrence",
    "insight": "Cubing a sum of three exponentials gives ten exponentials. The first and last coefficients of the new recurrence are their sum and their product.",
    "check": "The number of products of three roots with repetition is C(5, 2) = 10, not 27 or 3.",
    "diagnostic": {
      "question": "Which step in finding the recurrence for the cubes needs practice?",
      "choices": {
        "starting": {
          "label": "Writing the closed form",
          "task": "Express the nth term through the three characteristic roots.",
          "card": "linear-recurrence"
        },
        "recognition": {
          "label": "Listing the new roots",
          "task": "Cube a sum of three exponentials and list which products of roots appear."
        },
        "concept": {
          "label": "Computing the sum of the ten products",
          "task": "Express it through the elementary symmetric sums.",
          "card": "vietas-general"
        },
        "carelessness": {
          "label": "Computing the product of the ten products",
          "task": "Count how often each root appears in total."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Practice on the squares of a two-term recurrence, where three products of roots appear."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-pumac-division-a-algebra-7": {
    "practiceCard": "arctan-telescoping",
    "insight": "The hint is the first case of an identity for every even index. It turns two neighboring products into a difference of squares.",
    "check": "The pairs begin at n = 2. The first term, arctan(1)·arctan(1) = π²/16, is added separately.",
    "diagnostic": {
      "question": "Which step in summing the products of arctangents needs practice?",
      "choices": {
        "recognition": {
          "label": "Generalizing the hint",
          "task": "Test arctan(1/3) = arctan(1/5) + arctan(1/8) and state the pattern.",
          "card": "arctan-telescoping"
        },
        "concept": {
          "label": "Proving the identity",
          "task": "Apply the tangent addition formula and a Fibonacci product identity."
        },
        "connect": {
          "label": "Pairing the terms",
          "task": "Take out the common factor from two consecutive products and look for a difference of squares.",
          "card": "telescoping"
        },
        "carelessness": {
          "label": "Handling the first term",
          "task": "Decide where the pairs start and what is left over."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Add the first ten terms numerically and compare with π²/8."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-pumac-division-a-algebra-8": {
    "practiceCard": "cyclotomic-polynomials",
    "insight": "Group the second product by the order of the root of unity. Two cyclotomic polynomials interact only when their orders differ by a prime power factor.",
    "check": "The case n/d = 2, 4 or 8 all give powers of 2. Include all three divisors.",
    "diagnostic": {
      "question": "Which step in evaluating the double product needs practice?",
      "choices": {
        "starting": {
          "label": "Fixing one factor",
          "task": "For a fixed root z, name the polynomial whose roots run over the first product.",
          "card": "cyclotomic-polynomials"
        },
        "recognition": {
          "label": "Grouping by order",
          "task": "Sort the numbers with gcd(j, n) ≠ 1 by the order of the root of unity."
        },
        "concept": {
          "label": "Using the resultant rule",
          "task": "Decide which divisors d make n/d a prime power, and what each contributes."
        },
        "carelessness": {
          "label": "Adding totients",
          "task": "Compute the totients of 1012, 506, 253, 184 and 88.",
          "card": "eulers-totient"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check the rule on f(6) or f(12) by computing the product numerically."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-pumac-division-b-algebra-1": {
    "practiceCard": "square-of-sum",
    "insight": "The expression 7 ± 2√10 is a perfect square of √5 ± √2, because 5 + 2 = 7 and 5 · 2 = 10.",
    "check": "The second root is √5 − √2, which is positive. Taking √2 − √5 would give 2√5 instead.",
    "diagnostic": {
      "question": "Which step in simplifying the nested radicals needs practice?",
      "choices": {
        "recognition": {
          "label": "Seeing a perfect square",
          "task": "Find two numbers with sum 7 and product 10.",
          "card": "square-of-sum"
        },
        "carelessness": {
          "label": "Choosing the sign of the root",
          "task": "Decide which of √5 − √2 and √2 − √5 is positive."
        },
        "concept": {
          "label": "Another route",
          "task": "Square A itself and simplify the product of the two radicals."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Square A directly: use √(7 + 2√10) · √(7 − 2√10) = 3."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-pumac-division-b-algebra-2": {
    "practiceCard": "substitute-repeated-block",
    "insight": "The expression is a quadratic in x² + 1/x², which is also what the question asks for.",
    "check": "Squaring x² + 1/x² leaves a middle term of 2. The root −25 is impossible for real x.",
    "diagnostic": {
      "question": "Which step in finding x² + 1/x² needs practice?",
      "choices": {
        "starting": {
          "label": "Choosing the substitution",
          "task": "Name the quantity asked for and write the other terms with it.",
          "card": "substitute-repeated-block"
        },
        "carelessness": {
          "label": "Squaring correctly",
          "task": "Expand (x² + 1/x²)² and keep the middle term."
        },
        "concept": {
          "label": "Choosing the root",
          "task": "Decide which root of the quadratic a real x allows."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check your answer: 21² − 2 + 4 · 21."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-pumac-division-a-combinatorics-1": {
    "practiceCard": "recursive-counting",
    "insight": "Count what the three copies bring and subtract the segments that merge where they meet.",
    "check": "The formula gives a₁ = 6, the value stated in the problem.",
    "diagnostic": {
      "question": "Which step in counting the maximal segments needs practice?",
      "choices": {
        "recognition": {
          "label": "Setting up a recursion",
          "task": "Compare the segments of Sₙ₊₁ with those of its three copies of Sₙ.",
          "card": "recursive-counting"
        },
        "concept": {
          "label": "Finding which segments merge",
          "task": "Mark, in S₂, the places where segments from two copies lie on one line and touch."
        },
        "carelessness": {
          "label": "Iterating carefully",
          "task": "Apply the recursion five times from a₀ = 3."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Count the 15 maximal segments of S₂ from the drawing."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-pumac-division-a-combinatorics-2": {
    "practiceCard": "order-statistics",
    "insight": "Once the maximum is known, the remaining numbers are ordinary uniform numbers on a shorter interval.",
    "check": "Divide by 20, not 19: the average includes the largest number.",
    "diagnostic": {
      "question": "Which step in finding the expected average needs practice?",
      "choices": {
        "concept": {
          "label": "Conditioning on the maximum",
          "task": "Describe the distribution of the other 19 numbers.",
          "card": "order-statistics"
        },
        "starting": {
          "label": "Adding expectations",
          "task": "Write the expected sum as the maximum plus 19 equal terms.",
          "card": "expected-value"
        },
        "carelessness": {
          "label": "Averaging over all 20",
          "task": "Include the largest number in both the sum and the count."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Do the same problem with 2 numbers and maximum m, where the average is 3m/4."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-pumac-division-a-combinatorics-3": {
    "practiceCard": "indicator-variables",
    "insight": "Ask for each position separately. The largest of the first k numbers is equally likely to be in any of the k places.",
    "check": "The first number always stays, which matches the probability 1/1.",
    "diagnostic": {
      "question": "Which step in finding the expected number remaining needs practice?",
      "choices": {
        "recognition": {
          "label": "Using linearity",
          "task": "Write the number remaining as a sum of six indicators.",
          "card": "indicator-variables"
        },
        "concept": {
          "label": "Probability for one position",
          "task": "Find the chance that the kth number is the largest of the first k."
        },
        "carelessness": {
          "label": "Adding the fractions",
          "task": "Use the common denominator 60 and reduce."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "List all six permutations of 1, 2, 3 and average the numbers remaining."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-pumac-division-a-combinatorics-4": {
    "practiceCard": "simulate-the-process",
    "insight": "Four wins and one loss in five rounds leave little room. The loss must come right after a small card has entered Michael's hand.",
    "check": "The two cards won go to the bottom in random order, so each round doubles the possibilities, each with probability ½.",
    "diagnostic": {
      "question": "Which step in following the card game needs practice?",
      "choices": {
        "starting": {
          "label": "Counting wins and losses",
          "task": "Find how many of the five rounds Michael wins and which round the loss can be.",
          "card": "simulate-the-process"
        },
        "concept": {
          "label": "Splitting by the starting order",
          "task": "Fix Michael's first card and Steven's order, and find which starts can last five rounds.",
          "card": "casework-method"
        },
        "carelessness": {
          "label": "Tracking the random order",
          "task": "After each round, list both possible orders of the two cards that go to the bottom."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Play out Steven's order 1, 2, 3 against the 4 and draw the tree of possible games."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-pumac-division-a-combinatorics-5": {
    "practiceCard": "independent-events",
    "insight": "Follow the change, not the votes. A single flip survives a round with probability ½ because it matters only when the other two are split.",
    "check": "When two of the three winners flip, the result changes only if those two were equal to each other.",
    "diagnostic": {
      "question": "Which step in finding the chance the outcome changes needs practice?",
      "choices": {
        "starting": {
          "label": "Placing the three ballots",
          "task": "Find the groups of 1, 15 and 27 in the first and second rounds."
        },
        "concept": {
          "label": "Passing one flip through a round",
          "task": "Decide when flipping one of three votes changes the majority.",
          "card": "independent-events"
        },
        "recognition": {
          "label": "Splitting the final by how many flips arrive",
          "task": "Treat one, two and three changed winners separately.",
          "card": "casework-method"
        },
        "carelessness": {
          "label": "Checking the two-flip case",
          "task": "Try the votes A, A, B and A, B, B with the first two flipped."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Solve the same problem for nine voters with ballots 1, 5 and 9 flipped."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-pumac-division-a-combinatorics-6": {
    "practiceCard": "complementary-counting",
    "insight": "The instruction on a vertex records the last way Ezzie left it. In a state that recurs, those last exits must all lead to where he is now.",
    "check": "A configuration includes his position, so there are 6 · 64 = 384 in all, not 64.",
    "diagnostic": {
      "question": "Which step in counting the irrepeatable configurations needs practice?",
      "choices": {
        "recognition": {
          "label": "Counting the complement",
          "task": "Decide which configurations lie on a cycle of the process, and subtract from the total.",
          "card": "complementary-counting"
        },
        "starting": {
          "label": "Reading an instruction",
          "task": "Say what a vertex's instruction tells you about his last exit from it."
        },
        "concept": {
          "label": "Following last exits",
          "task": "Explain why the last exits from the other five vertices lead to his position.",
          "card": "bijection-method"
        },
        "carelessness": {
          "label": "Counting the patterns",
          "task": "Count the ways the five other arrows can point toward him along the hexagon."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Do the same count on a triangle by listing all 24 configurations."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-pumac-division-a-combinatorics-7": {
    "practiceCard": "roots-of-unity",
    "insight": "Split the 20 roots into five rotated copies of {1, i, −1, −i}. The five copies must have the same sum.",
    "check": "Subsets made of opposite pairs give only 2¹⁰ = 1024. The full count must also include those using regular pentagons.",
    "diagnostic": {
      "question": "Which step in counting subsets with sum 0 needs practice?",
      "choices": {
        "starting": {
          "label": "Writing the roots as products",
          "task": "Express each 20th root of unity as a fourth root times a fifth root.",
          "card": "roots-of-unity"
        },
        "concept": {
          "label": "Using independence",
          "task": "State when a combination of 1, ζ, ζ², ζ³, ζ⁴ with Gaussian coefficients is 0."
        },
        "recognition": {
          "label": "Separating real and imaginary parts",
          "task": "Count the choices of 1 and −1 with a given sum, and do the same for i and −i.",
          "card": "complex-basics"
        },
        "carelessness": {
          "label": "Counting all common values",
          "task": "Include the values 1 and −1 as well as 0.",
          "card": "casework-method"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Do the same count for the 12th roots of unity, using 12 = 4 · 3."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-pumac-division-a-combinatorics-8": {
    "practiceCard": "recursive-counting",
    "insight": "A cycle is forced to go around the three copies, so it splits into three paths. Two kinds of path, with and without the third corner, are enough for a recursion.",
    "check": "The recursion begins at S₁, not S₀, because a single triangle has no interior vertices to visit.",
    "diagnostic": {
      "question": "Which step in counting the cycles needs practice?",
      "choices": {
        "starting": {
          "label": "Cutting the cycle at the merged corners",
          "task": "Describe the part of the cycle inside one copy.",
          "card": "recursive-counting"
        },
        "concept": {
          "label": "Defining two path counts",
          "task": "Say why you need both the paths that visit the third corner and those that skip it."
        },
        "recognition": {
          "label": "Assigning the shared corner",
          "task": "Decide which copy visits the merged corner that the path does not cross.",
          "card": "casework-method"
        },
        "carelessness": {
          "label": "Starting values",
          "task": "List the paths in S₁ between two corners with and without the third corner."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Find the 8 cycles on S₂ and match them with 2 · 2 · 2."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-pumac-division-b-combinatorics-1": {
    "practiceCard": "bijection-method",
    "insight": "A path without moves to the left is fixed by the height at which it crosses each vertical line.",
    "check": "Vertical moves inside one column cannot reverse, because that would revisit a square.",
    "diagnostic": {
      "question": "Which step in counting the paths needs practice?",
      "choices": {
        "recognition": {
          "label": "Finding what determines a path",
          "task": "Suppose you know the row of every right move. Reconstruct the rest of the path.",
          "card": "bijection-method"
        },
        "concept": {
          "label": "Multiplying choices",
          "task": "Count the rows available for each right move."
        },
        "carelessness": {
          "label": "Counting right moves",
          "task": "Check how many times he moves right on a board 5 squares wide."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "List all 3 paths on a board 2 squares wide and 3 squares tall."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-pumac-division-b-combinatorics-2": {
    "practiceCard": "gamblers-ruin",
    "insight": "Only the lead matters. It moves up with probability ¾ and down with probability ¼ until it reaches 2 or −2.",
    "check": "Connor needs just one more point at the start, while Ben needs a net gain of three.",
    "diagnostic": {
      "question": "Which step in finding the probability that Ben wins needs practice?",
      "choices": {
        "starting": {
          "label": "Setting up the states",
          "task": "List the possible leads and mark where the game ends."
        },
        "concept": {
          "label": "Using the ruin formula",
          "task": "Identify the starting distance from each end and the ratio of the two probabilities.",
          "card": "gamblers-ruin"
        },
        "carelessness": {
          "label": "Placing the start",
          "task": "Check whether Ben's lead starts at 1 or −1."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Solve the three equations for the leads −1, 0 and 1 directly."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-pumac-division-a-geometry-1": {
    "practiceCard": "nested-similar",
    "insight": "An inscribed square's size depends only on its tilt. Equal tilts mean equal ratios, so the three sides form a geometric sequence.",
    "check": "The smallest side should be a little under 10, less than 13 by the same factor as 13 is less than 17.",
    "diagnostic": {
      "question": "Which step in relating the three squares needs practice?",
      "choices": {
        "recognition": {
          "label": "Comparing the two tilts",
          "task": "Explain why the middle square makes the same angle with both of the others."
        },
        "concept": {
          "label": "Setting the ratio",
          "task": "Write the equal ratios of consecutive side lengths.",
          "card": "nested-similar"
        },
        "carelessness": {
          "label": "Solving the proportion",
          "task": "Solve x/13 = 13/17 and check that the fraction is reduced."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Use side s and tilt θ to show that the outer side is s(cos θ + sin θ)."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-pumac-division-a-geometry-2": {
    "practiceCard": "folded-paper",
    "insight": "Each fold copies an angle at M onto the angle next to it. That makes all three angles at M equal.",
    "check": "The folded corners lie on top of triangle MEF, so they add no new area.",
    "diagnostic": {
      "question": "Which step in finding the folded shape needs practice?",
      "choices": {
        "starting": {
          "label": "Marking equal angles",
          "task": "Mark the angles at M that each fold makes equal.",
          "card": "folded-paper"
        },
        "concept": {
          "label": "Finding AF and BE",
          "task": "Use the angle at M and AM = ½ to find both lengths.",
          "card": "equilateral-triangle-facts"
        },
        "recognition": {
          "label": "Seeing where the corners land",
          "task": "Decide whether the folded triangles stick out of triangle MEF."
        },
        "carelessness": {
          "label": "Adding the pieces",
          "task": "Subtract the height √3/2 from 1 to get the uncovered rectangle."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Fold a real square with 60° angles at the midpoint of a side."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-pumac-division-a-geometry-3": {
    "practiceCard": "right-triangle-inradius",
    "insight": "A line perpendicular to a side is tangent to the incircle when its distance from the touch point on that side is the inradius.",
    "check": "For AC = 4/3 the triangle is a 3-4-5 triangle with inradius 1/3, and the bisector is 2/3 from AB.",
    "diagnostic": {
      "question": "Which step in using the two tangency conditions needs practice?",
      "choices": {
        "starting": {
          "label": "Placing the incircle",
          "task": "Mark its touch points and the distance r from each leg.",
          "card": "right-triangle-inradius"
        },
        "concept": {
          "label": "Writing the condition on BC",
          "task": "Find how far the touch point on BC is from the midpoint of BC.",
          "card": "incircle-tangent-lengths"
        },
        "connect": {
          "label": "Solving for x",
          "task": "Use the Pythagorean theorem for BC in terms of x.",
          "card": "pythagorean-theorem"
        },
        "carelessness": {
          "label": "Considering both cases",
          "task": "Solve for y when AC is longer than AB and when it is shorter."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check both answers on the triangles 1, 4/3, 5/3 and 1, √3, 2."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-pumac-division-a-geometry-4": {
    "practiceCard": "archimedes-broken-chord",
    "insight": "P is the midpoint of the arc through C. That is exactly the setting of the broken chord theorem.",
    "check": "AX must be less than AC = 14, and 13.5 is.",
    "diagnostic": {
      "question": "Which step in finding AX needs practice?",
      "choices": {
        "recognition": {
          "label": "Recognizing the arc midpoint",
          "task": "Say what AP = BP and the side of AB tell you about P.",
          "card": "archimedes-broken-chord"
        },
        "concept": {
          "label": "Proving the length",
          "task": "On ray AC beyond C, mark D with CD = CB and show that PD = PB."
        },
        "carelessness": {
          "label": "Choosing the longer side",
          "task": "Check that the foot lies on the longer of the two sides CA and CB."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check the answer with coordinates for the 13-14-15 triangle."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-pumac-division-a-geometry-5": {
    "practiceCard": "perpendicular-bisector-locus",
    "insight": "Work in triangle ABN, where N is the midpoint of AC. There AX is an angle bisector and XA = XB.",
    "check": "The corrected question asks for m + n, not for BC² itself.",
    "diagnostic": {
      "question": "Which step in combining the three lines needs practice?",
      "choices": {
        "starting": {
          "label": "Choosing a smaller triangle",
          "task": "Replace triangle ABC by triangle ABN and mark all known lengths.",
          "card": "perpendicular-bisector-locus"
        },
        "concept": {
          "label": "Finding XN",
          "task": "Use the angle bisector from A in triangle ABN.",
          "card": "angle-bisector-theorem"
        },
        "recognition": {
          "label": "Getting an equation for AB",
          "task": "Use the length of the bisector AX in terms of the sides and the two parts of BN.",
          "card": "stewarts-theorem"
        },
        "connect": {
          "label": "Returning to triangle ABC",
          "task": "Find cos A from the half angle and apply the law of cosines.",
          "card": "law-of-cosines"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Place A at the origin with AC on the x-axis and check that X lies on all three lines."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-pumac-division-a-geometry-6": {
    "practiceCard": "spiral-similarity",
    "insight": "Directly similar triangles that share a vertex are related by one multiplication. Applying it twice takes B to C and then to D.",
    "check": "Here z − 1 = −2 ± i has modulus √5, so BC is longer than AC = 10√2.",
    "diagnostic": {
      "question": "Which step in using the similar triangles needs practice?",
      "choices": {
        "starting": {
          "label": "Placing A at the origin",
          "task": "Write C and D as multiples of B by powers of one complex number.",
          "card": "spiral-similarity"
        },
        "concept": {
          "label": "Writing the centroid condition",
          "task": "Set the sum of the three vertices of BCM equal to 0.",
          "card": "centroid-division"
        },
        "connect": {
          "label": "Solving for z",
          "task": "Solve the quadratic and find |z − 1|.",
          "card": "complex-bash"
        },
        "carelessness": {
          "label": "Squaring the length",
          "task": "The question asks for BC², so square 10√5."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Take B = 10 and z = −1 + i, plot the points, and check the centroid."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-pumac-division-a-geometry-7": {
    "practiceCard": "complex-basics",
    "insight": "Each step either adds a fixed vector or not. Allowing part of each vector gives the convex hull, a sum of segments in only four directions.",
    "check": "The area of I₀ is ½ and each step keeps it, so the hull's area must be more than ½. It is 5/3.",
    "diagnostic": {
      "question": "Which step in finding the convex hull needs practice?",
      "choices": {
        "starting": {
          "label": "Unrolling the recursion",
          "task": "Write a point of the limit as a sum of rotated and shrunken copies of one vector.",
          "card": "complex-basics"
        },
        "recognition": {
          "label": "Passing to the convex hull",
          "task": "Explain why the hull allows every coefficient between 0 and 1.",
          "card": "zonogon-minkowski"
        },
        "concept": {
          "label": "Grouping parallel segments",
          "task": "Add the lengths of the segments that are four steps apart.",
          "card": "geometric-series"
        },
        "carelessness": {
          "label": "Adding the six parallelograms",
          "task": "List every pair of directions and the sine of the angle between them."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Compute the hull of I₁ and I₂ and compare the areas with 5/3."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-pumac-division-a-geometry-8": {
    "practiceCard": "thales-theorem",
    "insight": "The major axis gives one condition, a right angle at the vertex. The minor axis gives the second, by asking that its end also makes 45° with the axis.",
    "check": "The points also satisfy x²/3 − z² = 1, the hyperbola of vertices of all cones through this ellipse.",
    "diagnostic": {
      "question": "Which step in locating the vertex of the cone needs practice?",
      "choices": {
        "starting": {
          "label": "Using the plane of symmetry",
          "task": "Find the angle at which the vertex sees the major axis.",
          "card": "thales-theorem"
        },
        "recognition": {
          "label": "Finding a second condition",
          "task": "Use an end of the minor axis, which must also lie on the cone.",
          "card": "cone-formulas"
        },
        "concept": {
          "label": "Writing it with distances",
          "task": "Express the projections onto the axis with the distances from V to the ends of the major axis."
        },
        "connect": {
          "label": "Another route",
          "task": "Intersect the circle x² + z² = 4 with the hyperbola x²/3 − z² = 1.",
          "card": "hyperbola-properties"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check that V = (√15/2, 0, 1/2) makes 45° with its axis for several points of the ellipse."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-pumac-division-b-geometry-1": {
    "practiceCard": "lattice-points-circle",
    "insight": "A shortest closed route through points in convex position never crosses itself, so it follows the polygon around the circle.",
    "check": "The form √a + √b needs the coefficients moved inside: 8√10 = √640 and 4√2 = √32.",
    "diagnostic": {
      "question": "Which step in finding the shortest route needs practice?",
      "choices": {
        "starting": {
          "label": "Listing the points",
          "task": "Find all integer solutions of x² + y² = 25.",
          "card": "lattice-points-circle"
        },
        "concept": {
          "label": "Measuring the steps",
          "task": "Find the three distances in the first quadrant.",
          "card": "distance-midpoint"
        },
        "recognition": {
          "label": "Choosing the order",
          "task": "Explain why a route that crosses itself can be shortened."
        },
        "carelessness": {
          "label": "Moving the coefficients inside",
          "task": "Write 8√10 and 4√2 as single square roots."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Draw the 12 points and compare your route with one that skips a point and returns."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-pumac-division-b-geometry-2": {
    "practiceCard": "polygon-angle-sums",
    "insight": "Rolling a triangle of the same side length is a series of turns about the vertices, so the region is a union of five equal sectors.",
    "check": "The five overlaps are counted twice in the total of the sectors, so subtract each once.",
    "diagnostic": {
      "question": "Which step in finding the covered area needs practice?",
      "choices": {
        "starting": {
          "label": "Following one turn",
          "task": "Find the point the triangle turns about and the angles its sides sweep.",
          "card": "polygon-angle-sums"
        },
        "concept": {
          "label": "Finding the overlap",
          "task": "Compute the area within distance 1 of both ends of a side, on the outside.",
          "card": "circular-segment"
        },
        "recognition": {
          "label": "Checking other overlaps",
          "task": "Compare the distance between vertices that are not neighbors with the radii."
        },
        "carelessness": {
          "label": "Combining over one denominator",
          "task": "Write 11π/6 + 5√3/4 as a fraction with denominator 12."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Estimate the area from a careful drawing and compare it with about 7.92."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-pumac-division-a-number-theory-1": {
    "practiceCard": "modular-basics",
    "insight": "Adding multiples of 3 reaches everything large in the classes that f already hits. So only the values of f modulo 3 matter.",
    "check": "A = 0 is not allowed, so there are three choices for A, not four.",
    "diagnostic": {
      "question": "Which step in deciding which polynomials are full needs practice?",
      "choices": {
        "recognition": {
          "label": "Reducing modulo 3",
          "task": "Say which integers are reached when f(x) has a given remainder.",
          "card": "modular-basics"
        },
        "concept": {
          "label": "Quadratic case",
          "task": "Check how many remainders x² + Bx + C takes modulo 3."
        },
        "starting": {
          "label": "Splitting on A",
          "task": "Treat A divisible by 3 and A not divisible by 3 separately.",
          "card": "casework-method"
        },
        "carelessness": {
          "label": "Counting digits",
          "task": "Count the digits from 1 to 9 that are and are not multiples of 3."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Test 3x² + x + 1 and x² + x + 1 by listing their remainders modulo 3."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-pumac-division-a-number-theory-2": {
    "practiceCard": "casework-method",
    "insight": "The gcd condition means no prime is split between the two factors. The remaining choices are independent, so the sum of products is a product of sums.",
    "check": "Swapping the two factors gives the same B. The 16 choices give 8 different values.",
    "diagnostic": {
      "question": "Which step in summing the possible values of B needs practice?",
      "choices": {
        "starting": {
          "label": "Factoring over the integers",
          "task": "Write the quadratic as (ax + b)(cx + d) and express B."
        },
        "concept": {
          "label": "Using the gcd condition",
          "task": "Find what happens if 2 divides both a and c, and treat 7, 3 and 5 alike.",
          "card": "casework-method"
        },
        "recognition": {
          "label": "Summing without listing",
          "task": "Write the sum of all products ad as a product of smaller sums.",
          "card": "sum-of-divisors"
        },
        "carelessness": {
          "label": "Allowing for repeats",
          "task": "Decide how many choices give the same B."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "List all eight values of B and add them: the smallest is 331."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-pumac-division-a-number-theory-3": {
    "practiceCard": "eulers-totient",
    "insight": "An additive map is decided by the image of 1, so it is multiplication by a unit. The images of s are all numbers with the same gcd with 100.",
    "check": "The element 100 plays the part of 0 modulo 100. Its only image is 100, so f(100) = 100, which is not the least value.",
    "diagnostic": {
      "question": "Which step in finding the possible values of σ(s) needs practice?",
      "choices": {
        "starting": {
          "label": "Finding all such maps",
          "task": "Express every σ(s) through σ(1), and decide which values of σ(1) give a permutation."
        },
        "concept": {
          "label": "Describing the images of s",
          "task": "Compare the gcd of s with 100 and the gcd of its images with 100.",
          "card": "eulers-totient"
        },
        "recognition": {
          "label": "Summing the images",
          "task": "Pair each number coprime to n with n minus it.",
          "card": "coprime-residue-sum"
        },
        "carelessness": {
          "label": "Checking the small cases",
          "task": "Find f(50) and f(100) separately."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Do the same problem with 12 in place of 100."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-pumac-division-a-number-theory-4": {
    "practiceCard": "eulers-totient",
    "insight": "Sort the numbers by which prime the gcd is. Every count is a simple fraction of φ(m), so the condition becomes a sum of unit fractions equal to 1.",
    "check": "Read the definition of φ in the problem: a is less than m. That decides the case m = 1.",
    "diagnostic": {
      "question": "Which step in solving r(m) = φ(m) needs practice?",
      "choices": {
        "starting": {
          "label": "Counting by gcd",
          "task": "For one prime p dividing m, count the a with gcd(a, m) = p.",
          "card": "eulers-totient"
        },
        "concept": {
          "label": "Comparing φ(m/p) with φ(m)",
          "task": "Treat p² dividing m and p dividing m only once separately."
        },
        "connect": {
          "label": "Solving the fraction equation",
          "task": "Find sets of primes whose terms add to 1, starting with the prime 2.",
          "card": "casework-method"
        },
        "carelessness": {
          "label": "Checking m = 1",
          "task": "Apply the problem's definitions of r and φ to m = 1."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Verify m = 12 by listing the gcd of every a up to 12 with 12."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-pumac-division-a-number-theory-5": {
    "practiceCard": "sum-of-divisors",
    "insight": "For twice an odd number, the even divisors are the odd ones doubled. The condition turns into a familiar one on the odd part.",
    "check": "Only proper divisors count, so n itself is removed from the even sum.",
    "diagnostic": {
      "question": "Which step in finding the smallest nice number needs practice?",
      "choices": {
        "starting": {
          "label": "Pairing even and odd divisors",
          "task": "Write n = 2m and list the even divisors through the divisors of m."
        },
        "concept": {
          "label": "Simplifying the condition",
          "task": "Turn it into an inequality between σ(m) and m.",
          "card": "sum-of-divisors"
        },
        "recognition": {
          "label": "Searching for m",
          "task": "Bound σ(m)/m by the primes of m to see which primes are needed."
        },
        "carelessness": {
          "label": "Removing n itself",
          "task": "Check that n is subtracted from the even divisors and not from the odd ones."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Compute σ for 315, 495, 585 and 945 and compare each with twice the number."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-pumac-division-a-number-theory-6": {
    "practiceCard": "complementary-counting",
    "insight": "Divisible by 4 means at least two carries. Pairs with no carry or one carry are easy to count digit by digit.",
    "check": "A carry out of the top position would leave the first 64 rows, so there are only five places for a single carry.",
    "diagnostic": {
      "question": "Which step in counting entries divisible by 4 needs practice?",
      "choices": {
        "recognition": {
          "label": "Counting the complement",
          "task": "Count the entries whose power of 2 is 0 or 1.",
          "card": "complementary-counting"
        },
        "concept": {
          "label": "Using carries",
          "task": "Say what the number of carries in binary tells you about the entry.",
          "card": "kummers-theorem"
        },
        "starting": {
          "label": "Counting entries with no carry",
          "task": "List the digit pairs allowed in each position.",
          "card": "pascal-parity"
        },
        "carelessness": {
          "label": "Placing the single carry",
          "task": "Find the digit pairs forced at the carry and just above it."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check the method on rows 0 to 7 by writing them out."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-pumac-division-a-number-theory-7": {
    "practiceCard": "sum-of-two-squares",
    "insight": "A grid is fixed by its two row sums, two column sums and one entry. So counting grids is counting pairs of ways to write n as a sum of two squares.",
    "check": "Entries must be distinct, so the same representation cannot be used for both rows and columns.",
    "diagnostic": {
      "question": "Which step in counting perfectly perfect squares needs practice?",
      "choices": {
        "starting": {
          "label": "Fixing the row and column sums",
          "task": "Show that the row sums and the column sums are two ways to write n as a sum of two squares."
        },
        "concept": {
          "label": "Finding candidates for n",
          "task": "List numbers with several representations as a sum of two squares.",
          "card": "sum-of-two-squares"
        },
        "recognition": {
          "label": "Counting the free entry",
          "task": "With s < t, find the range of the entry in the small row and small column.",
          "card": "casework-method"
        },
        "carelessness": {
          "label": "Removing equal entries",
          "task": "Check when two entries in the same row or column are equal."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Compute f(65) and f(85) by hand and compare them with n."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-pumac-division-a-number-theory-8": {
    "practiceCard": "reduce-divisibility-constant",
    "insight": "Pairwise coprime denominators force each number to divide the sum of all three. The product of the numbers is then at most the size of their sum, which leaves few cases.",
    "check": "The problem says integers, not positive integers. The case 1, b, −1 gives N = 1.",
    "diagnostic": {
      "question": "Which step in finding every value of N needs practice?",
      "choices": {
        "starting": {
          "label": "Clearing denominators",
          "task": "Multiply out and read the equation modulo a."
        },
        "concept": {
          "label": "Getting abc | a + b + c",
          "task": "Use that the three numbers are pairwise coprime.",
          "card": "reduce-divisibility-constant"
        },
        "recognition": {
          "label": "Bounding the positive case",
          "task": "Compare abc with 3 times the largest number.",
          "card": "bounding-diophantine"
        },
        "carelessness": {
          "label": "Allowing negative numbers",
          "task": "Repeat the argument with one negative number.",
          "card": "casework-method"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Verify N for (1, 1, 2) and (1, 2, 3) in the original equation."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-pumac-division-b-number-theory-1": {
    "practiceCard": "sum-of-divisors",
    "insight": "The factor 32 is common to every term, so add the five numbers 2ⁿ⁺¹ − 1 first.",
    "check": "The sum starts at n = 0, where f(0) = 32.",
    "diagnostic": {
      "question": "Which step in adding the divisor sums needs practice?",
      "choices": {
        "concept": {
          "label": "Finding f(n)",
          "task": "Use the formula for the sum of divisors of a product of prime powers.",
          "card": "sum-of-divisors"
        },
        "starting": {
          "label": "Taking out the common factor",
          "task": "Write the five values with the factor 32 outside."
        },
        "carelessness": {
          "label": "Starting at n = 0",
          "task": "Check that five values of n are included."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "List the factors of 62 and add them to check f(1)."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2024-pumac-division-b-number-theory-2": {
    "practiceCard": "double-summation",
    "insight": "Each term is a product of a part with x and a part with y, so the double sum is a product of two single sums.",
    "check": "Reduce 1012 and 2025 modulo 31 first: they leave 20 and 10.",
    "diagnostic": {
      "question": "Which step in finding the remainder needs practice?",
      "choices": {
        "recognition": {
          "label": "Factoring the double sum",
          "task": "Take x out of the inner sum.",
          "card": "double-summation"
        },
        "starting": {
          "label": "Adding 1 to 2024",
          "task": "Use the formula for the sum of the first n whole numbers.",
          "card": "triangular-numbers"
        },
        "concept": {
          "label": "Reducing modulo 31",
          "task": "Replace each factor by its remainder before multiplying.",
          "card": "modular-basics"
        },
        "carelessness": {
          "label": "Squaring at the end",
          "task": "Square the remainder and reduce once more."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Split 1 to 2024 into blocks of 31 and use that each block's sum is a multiple of 31."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-pascal-contest-1": {
    "practiceCard": "alternating-sum-grouping",
    "insight": "Each pair, 8 − 7, 6 − 5, 4 − 3 and 2 − 1, is 1.",
    "check": "There are four pairs, so the value is 4.",
    "diagnostic": {
      "question": "Which step in adding and subtracting in order needs practice?",
      "choices": {
        "recognition": {
          "label": "Pairing the terms",
          "task": "Group each number with the one subtracted from it.",
          "card": "alternating-sum-grouping"
        },
        "carelessness": {
          "label": "Working from left to right",
          "task": "Compute the running total after each step."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Find 10 − 9 + 8 − 7 + 6 − 5 + 4 − 3 + 2 − 1 without adding from left to right."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-pascal-contest-2": {
    "practiceCard": "sqrt-approximation",
    "insight": "The number 37 is just above 36, which is 6 squared.",
    "check": "The square of 7 is 49, much farther from 37 than 36 is.",
    "diagnostic": {
      "question": "Which step in estimating the square root needs practice?",
      "choices": {
        "concept": {
          "label": "Meaning of the square root",
          "task": "Say what number times itself gives 37, roughly.",
          "card": "sqrt-approximation"
        },
        "carelessness": {
          "label": "Not halving",
          "task": "Notice that 18 is about half of 37, not its square root."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Find the integer closest to the square root of 60."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-pascal-contest-3": {
    "practiceCard": "exponent-laws",
    "insight": "The left side is 8, and 8 is 2 multiplied by itself three times.",
    "check": "The left side has four terms, but the exponent is not 4: 2⁴ is 16.",
    "diagnostic": {
      "question": "Which step in solving for the exponent needs practice?",
      "choices": {
        "concept": {
          "label": "Reading a power of 2",
          "task": "List 2¹, 2², 2³ and 2⁴.",
          "card": "exponent-laws"
        },
        "carelessness": {
          "label": "Adding, not multiplying",
          "task": "Find the value of the left side before comparing."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Solve 2 + 2 + 2 + 2 + 2 + 2 + 2 + 2 = 2ˣ."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-pascal-contest-4": {
    "insight": "Put all five numbers in the same form before ordering them.",
    "check": "As decimals the numbers are 2.75, 2.3, 2.25, 2.45 and 2.9.",
    "diagnostic": {
      "question": "Which step in ordering the numbers needs practice?",
      "choices": {
        "starting": {
          "label": "Using one form",
          "task": "Write each mixed number as a decimal."
        },
        "carelessness": {
          "label": "Finding the middle",
          "task": "List all five in order and take the third, not the third as printed."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Order 1.6, 1½, 1⅗, 1.55 and 1⅔."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-pascal-contest-5": {
    "practiceCard": "cube",
    "insight": "A cube has 12 edges, so the hidden ones are the rest.",
    "check": "The three hidden edges meet at the one hidden corner.",
    "diagnostic": {
      "question": "Which step in counting the hidden edges needs practice?",
      "choices": {
        "concept": {
          "label": "Counting the edges of a cube",
          "task": "Count four on top, four on the bottom and four upright.",
          "card": "cube"
        },
        "carelessness": {
          "label": "Counting the visible ones",
          "task": "Trace each visible edge once."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Count how many faces and how many corners are hidden in the same picture."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-pascal-contest-6": {
    "practiceCard": "triangle-inequality",
    "insight": "Every path made only of horizontal and vertical steps has the same length here. The one with a slanted piece is a shortcut.",
    "check": "Four of the paths have length 8. The slanted piece in Figure 4 replaces 4 units with less than 3.",
    "diagnostic": {
      "question": "Which step in comparing the paths needs practice?",
      "choices": {
        "recognition": {
          "label": "Comparing grid paths",
          "task": "Find the length of each path that has only horizontal and vertical steps."
        },
        "concept": {
          "label": "Measuring the diagonal",
          "task": "Compare the diagonal of a 2 by 2 square with two of its sides.",
          "card": "triangle-inequality"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Find the exact length of the path in Figure 4."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-pascal-contest-7": {
    "insight": "Take away the engine first. What is left is made of equal cars.",
    "check": "Eight cars are 120 m long, and the engine adds 20 m.",
    "diagnostic": {
      "question": "Which step in finding the number of cars needs practice?",
      "choices": {
        "starting": {
          "label": "Writing the total length",
          "task": "Add the engine's length to n lengths of 15 m."
        },
        "carelessness": {
          "label": "Removing the engine",
          "task": "Subtract 20 m before dividing."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Find n if the total length were 200 m."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-pascal-contest-8": {
    "insight": "A number one more than a multiple of 12 leaves 1 with both divisors.",
    "check": "Check 13: it is 4 · 3 + 1 and 3 · 4 + 1.",
    "diagnostic": {
      "question": "Which step in comparing remainders needs practice?",
      "choices": {
        "starting": {
          "label": "Testing each choice",
          "task": "Find both remainders for each of the five numbers."
        },
        "concept": {
          "label": "Finding all such numbers",
          "task": "Decide which remainders after dividing by 12 work."
        },
        "carelessness": {
          "label": "Dividing with remainder",
          "task": "Check that each remainder is smaller than the divisor."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "List all numbers up to 30 with the same remainder on division by 3 and by 4."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-pascal-contest-9": {
    "practiceCard": "angle-chasing",
    "insight": "Angle PQR is made of three angles at Q, one from each triangle.",
    "check": "The three angles are 60°, 30° and 45°.",
    "diagnostic": {
      "question": "Which step in finding the angle at Q needs practice?",
      "choices": {
        "starting": {
          "label": "Splitting the angle",
          "task": "Name the three angles at Q that make up angle PQR."
        },
        "concept": {
          "label": "Angles in triangle QST",
          "task": "Use angle PTQ to find angle QTS, then the third angle.",
          "card": "angle-chasing"
        },
        "recognition": {
          "label": "Angles in triangle QRS",
          "task": "Use the equal sides QR and RS.",
          "card": "isosceles-triangle"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Find angle RST in the same diagram."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-pascal-contest-10": {
    "insight": "Each square has area 16, so 25% is 4 square units.",
    "check": "The squares with 4 units shaded are the first two in the top row and the last one in the bottom row.",
    "diagnostic": {
      "question": "Which step in finding the shaded parts needs practice?",
      "choices": {
        "concept": {
          "label": "Turning the percentage into area",
          "task": "Find 25% of the area of a 4 by 4 square."
        },
        "starting": {
          "label": "Splitting into triangles",
          "task": "Find each shaded area by halving rectangles or counting unit squares."
        },
        "carelessness": {
          "label": "Checking all six",
          "task": "Write the shaded area under each square before counting."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Find the percentage shaded in each of the other three squares."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-pascal-contest-11": {
    "practiceCard": "working-backwards",
    "insight": "The 18 at the top decides the empty rectangle in the bottom row. Then work up again.",
    "check": "The bottom row is 9, 2, 5, 1, 3.",
    "diagnostic": {
      "question": "Which step in filling in the rectangles needs practice?",
      "choices": {
        "starting": {
          "label": "Starting at a full pair",
          "task": "Find the rectangle above 9 and 2."
        },
        "recognition": {
          "label": "Working down from 18",
          "task": "Find the other rectangle below 18, and then the empty one in the bottom row.",
          "card": "working-backwards"
        },
        "carelessness": {
          "label": "Working up to y",
          "task": "Fill the rectangle above the 5 and the 1 before adding x."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Find y if the 18 were replaced by 20."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-pascal-contest-12": {
    "practiceCard": "reflection-coordinates",
    "insight": "Reflecting in the x-axis changes the sign of y. Moving left changes only x.",
    "check": "The point goes from (2, 3) to (2, −3) to (−1, −3).",
    "diagnostic": {
      "question": "Which step in moving the point needs practice?",
      "choices": {
        "concept": {
          "label": "Reflecting in the x-axis",
          "task": "Decide which coordinate changes sign.",
          "card": "reflection-coordinates"
        },
        "carelessness": {
          "label": "Moving left",
          "task": "Subtract 3 from the correct coordinate."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Do the two moves in the other order and compare."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-pascal-contest-13": {
    "insight": "After March two thirds of the books are left. Those are the 5 read in April and the 7 still unread.",
    "check": "With 18 books, Max reads 6, then 5, and has 7 left.",
    "diagnostic": {
      "question": "Which step in finding the number of books needs practice?",
      "choices": {
        "starting": {
          "label": "Writing what is left",
          "task": "Express the books left after March as a fraction of b."
        },
        "concept": {
          "label": "Undoing the fraction",
          "task": "If two thirds of b is 12, find one third first."
        },
        "carelessness": {
          "label": "Checking the story",
          "task": "Follow 18 books through March and April."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Solve the problem if Max read one quarter of the books in March."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-pascal-contest-14": {
    "practiceCard": "pythagorean-theorem",
    "insight": "The trapezoid is the square without a right triangle, and that triangle is 8-15-17.",
    "check": "The parallel sides are 7 and 15, so the area is also 15 · 22/2 = 165.",
    "diagnostic": {
      "question": "Which step in finding the area of the trapezoid needs practice?",
      "choices": {
        "starting": {
          "label": "Finding WV",
          "task": "Use the right triangle with sides 15 and 17.",
          "card": "pythagorean-theorem"
        },
        "concept": {
          "label": "Choosing a way to the area",
          "task": "Subtract the triangle from the square, or use the two parallel sides.",
          "card": "trapezoid-parallelogram-areas"
        },
        "carelessness": {
          "label": "Using VX",
          "task": "Check that VX is 15 − 8, not 8."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Compute the area both ways and compare."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-pascal-contest-15": {
    "insight": "Only the difference in fuel matters: 3.6 L for each 100 km.",
    "check": "Over 200 km Mike saves 7.2 L, which costs a little more than 10 dollars.",
    "diagnostic": {
      "question": "Which step in comparing the fuel costs needs practice?",
      "choices": {
        "recognition": {
          "label": "Using the difference",
          "task": "Subtract the two fuel rates before multiplying."
        },
        "starting": {
          "label": "Scaling to 200 km",
          "task": "Double the amounts given for 100 km."
        },
        "carelessness": {
          "label": "Multiplying by the price",
          "task": "Multiply 7.2 by 1.40 and place the decimal point."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Find the saving on a trip of 350 km."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-pascal-contest-16": {
    "insight": "PR and QS overlap in QR, so PS is 23 less QR. Make the overlap as long as possible.",
    "check": "QR must be less than PR = 8. The other lengths need not be integers, but PS must be.",
    "diagnostic": {
      "question": "Which step in making PS as short as possible needs practice?",
      "choices": {
        "starting": {
          "label": "Using the overlap",
          "task": "Write PS with PR, QS and QR."
        },
        "concept": {
          "label": "Bounding QR",
          "task": "Decide how large QR can be if P and Q are different points."
        },
        "carelessness": {
          "label": "Choosing an integer PS",
          "task": "Check that PS = 15 is not allowed and 16 is."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Find the largest possible integer length of PS."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-pascal-contest-17": {
    "insight": "The four pieces form a loop, each tab in the next piece's hole. Only one piece has a trapezoid tab and only one has a triangle hole.",
    "check": "Without piece 4 the order 1, 5, 2, 3 works, with each tab going into the next piece.",
    "diagnostic": {
      "question": "Which step in fitting the pieces together needs practice?",
      "choices": {
        "starting": {
          "label": "Listing tabs and holes",
          "task": "Write the shape of the tab and of the hole for each piece."
        },
        "recognition": {
          "label": "Looking for a rare shape",
          "task": "Find a shape that appears only once among the tabs or the holes."
        },
        "carelessness": {
          "label": "Checking the loop",
          "task": "Verify that the remaining four pieces close up in a loop."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Explain why pieces 1 and 4 cannot both be used."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-pascal-contest-18": {
    "practiceCard": "fencepost-counting",
    "insight": "Every term of the second sum is 3 more than the matching term of the first.",
    "check": "From 17 to 352 there are 336 integers, not 335.",
    "diagnostic": {
      "question": "Which step in comparing the two sums needs practice?",
      "choices": {
        "recognition": {
          "label": "Matching the terms",
          "task": "Compare 20 with 17, 21 with 18, and 355 with 352."
        },
        "concept": {
          "label": "Counting the terms",
          "task": "Count the integers from 17 to 352.",
          "card": "fencepost-counting"
        },
        "carelessness": {
          "label": "Another route",
          "task": "Remove 17, 18, 19 from the first sum and add 353, 354, 355."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Find the second sum directly with the formula for an arithmetic series."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-pascal-contest-19": {
    "practiceCard": "counting-shapes",
    "insight": "Count the squares of each size separately, first inside the 4 columns that run from top to bottom, then those that use the wider part.",
    "check": "There are 34 of size 1, 22 of size 2, 12 of size 3 and 4 of size 4.",
    "diagnostic": {
      "question": "Which step in counting all the squares needs practice?",
      "choices": {
        "starting": {
          "label": "Sorting by size",
          "task": "Count the squares of side 1, 2, 3 and 4 separately.",
          "card": "counting-shapes"
        },
        "concept": {
          "label": "Handling the wide part",
          "task": "Count the larger squares that reach into the two extra columns."
        },
        "carelessness": {
          "label": "Checking the largest size",
          "task": "Decide whether a square of side 5 fits."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Count the squares of all sizes in the 3 by 6 rectangle at the bottom."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-pascal-contest-20": {
    "practiceCard": "basic-probability",
    "insight": "Any pair with a quarter is worth at least 30 cents, and no pair without one is.",
    "check": "There are 15 pairs. Without a quarter there are only 6.",
    "diagnostic": {
      "question": "Which step in finding the probability needs practice?",
      "choices": {
        "starting": {
          "label": "Counting all pairs",
          "task": "Treat the six coins as different and count the pairs.",
          "card": "basic-probability"
        },
        "recognition": {
          "label": "Finding what decides the value",
          "task": "Compare the largest total without a quarter with 30 cents."
        },
        "carelessness": {
          "label": "Counting pairs with a quarter",
          "task": "Remember the pair with both quarters.",
          "card": "casework-method"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Find the probability by counting the pairs without a quarter."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-pascal-contest-21": {
    "practiceCard": "organized-listing",
    "insight": "The first two digits decide the third. List the pairs by the smaller digit.",
    "check": "The larger of the two digits plus the smaller is at most 9, and the two are different.",
    "diagnostic": {
      "question": "Which step in counting the combinations needs practice?",
      "choices": {
        "starting": {
          "label": "Reducing to pairs",
          "task": "Explain why only the first two digits need to be chosen."
        },
        "concept": {
          "label": "Listing in order",
          "task": "For each first digit, list the possible second digits.",
          "card": "organized-listing"
        },
        "carelessness": {
          "label": "Keeping the digits distinct",
          "task": "Leave out pairs such as 2, 2 and sums over 9."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Count the combinations if the third digit could be any number up to 15."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-pascal-contest-22": {
    "practiceCard": "casework-method",
    "insight": "The median can only be 11, 16 or x itself. Each case gives one equation.",
    "check": "The three values are 3, 13 and 28. Check in each case that the median is where you assumed.",
    "diagnostic": {
      "question": "Which step in finding the values of x needs practice?",
      "choices": {
        "starting": {
          "label": "Splitting into cases",
          "task": "Decide which numbers can be in the middle as x changes.",
          "card": "casework-method"
        },
        "concept": {
          "label": "Setting mean equal to median",
          "task": "Write the mean as (52 + x)/5 and solve in each case.",
          "card": "mean-median-mode"
        },
        "carelessness": {
          "label": "Checking each case",
          "task": "Put each x back and find the median of the five numbers."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Solve the same problem with 8 replaced by 9."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-pascal-contest-23": {
    "practiceCard": "circular-segment",
    "insight": "The four semicircles cover the square once and each petal twice. So their total area less the square is the area of the flower.",
    "check": "The exact area is 50π − 100, about 57.08.",
    "diagnostic": {
      "question": "Which step in finding the area of the flower needs practice?",
      "choices": {
        "recognition": {
          "label": "Counting the overlap",
          "task": "Add the areas of the four semicircles and compare the total with the square."
        },
        "concept": {
          "label": "Cutting a petal in half",
          "task": "Find the area between a quarter arc and its chord.",
          "card": "circular-segment"
        },
        "carelessness": {
          "label": "Using the radius",
          "task": "The radius of each semicircle is 5, not 10."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Find the area both ways and compare."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-pascal-contest-24": {
    "practiceCard": "triangular-numbers",
    "insight": "Count the digits up to the end of each block. After c copies of 1234 and the fives between them there are 4c + c(c − 1)/2 digits.",
    "check": "The 60th copy of 1234 ends at digit 2010, and the next 16 digits are all 5.",
    "diagnostic": {
      "question": "Which step in adding the first 2026 digits needs practice?",
      "choices": {
        "starting": {
          "label": "Finding the block lengths",
          "task": "Write the number of digits in the first k blocks.",
          "card": "triangular-numbers"
        },
        "concept": {
          "label": "Locating digit 2026",
          "task": "Find the largest number of copies of 1234 that fit."
        },
        "carelessness": {
          "label": "Counting the fives",
          "task": "Subtract the 240 other digits from 2026."
        },
        "connect": {
          "label": "Finishing the question",
          "task": "Add the digits of S, not of 2026."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Do the same for the first 50 digits and check by writing them out."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-pascal-contest-25": {
    "practiceCard": "casework-method",
    "insight": "Measure area in unit triangles: the hexagon has 36 − a² − b² − c² of them. Unit triangles always work, so the question is which larger tiles do.",
    "check": "A tile cannot be longer than the shortest side of the hexagon. Only the regular hexagon with side 2 allows a larger tile.",
    "diagnostic": {
      "question": "Which step in finding every value of n needs practice?",
      "choices": {
        "starting": {
          "label": "Listing the triples",
          "task": "Find all a ≤ b ≤ c with every pair adding to less than 6.",
          "card": "casework-method"
        },
        "concept": {
          "label": "Counting unit triangles",
          "task": "Find the number of unit triangles in each hexagon.",
          "card": "similar-figures-ratios"
        },
        "recognition": {
          "label": "Testing larger tiles",
          "task": "Compare the side of a tile with the shortest side of the hexagon."
        },
        "carelessness": {
          "label": "Finishing the question",
          "task": "Add the values of n and take the last two digits."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Draw the hexagon with a = b = c = 2 and cut it into 6 triangles."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-cayley-contest-1": {
    "insight": "The three numbers are evenly spaced, so the sum is three times the middle one.",
    "check": "3 · 15 = 45.",
    "diagnostic": {
      "question": "Which step in adding the three numbers needs practice?",
      "choices": {
        "recognition": {
          "label": "Using the middle number",
          "task": "Notice that 13 and 17 are the same distance from 15."
        },
        "carelessness": {
          "label": "Carrying",
          "task": "Add the units digits first and carry the ten."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Find 28 + 31 + 34 the same way."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-cayley-contest-2": {
    "practiceCard": "exponent-laws",
    "insight": "The exponent of 10 is the number of zeros after the 1.",
    "check": "A million is a thousand thousands, so the exponent is 3 + 3.",
    "diagnostic": {
      "question": "Which step in writing a million as a power of 10 needs practice?",
      "choices": {
        "concept": {
          "label": "Powers of ten",
          "task": "Write out 10³, 10⁴, 10⁵ and 10⁶ in full.",
          "card": "exponent-laws"
        },
        "carelessness": {
          "label": "Counting zeros",
          "task": "Write one million with its digits grouped in threes."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Write one billion and ten thousand as powers of 10."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-cayley-contest-3": {
    "practiceCard": "name-the-whole-expression",
    "insight": "The expression 12x + 3 is three times 4x + 1.",
    "check": "Solving gives x = 3, and 12 · 3 + 3 = 39.",
    "diagnostic": {
      "question": "Which step in evaluating the expression needs practice?",
      "choices": {
        "recognition": {
          "label": "Seeing a multiple",
          "task": "Compare 12x + 3 with 4x + 1.",
          "card": "name-the-whole-expression"
        },
        "starting": {
          "label": "Solving first",
          "task": "Find x from 4x + 1 = 13 and substitute."
        },
        "carelessness": {
          "label": "Multiplying every term",
          "task": "Check that both 4x and 1 are multiplied by 3."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Find 20x + 5 from the same equation without finding x."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-cayley-contest-4": {
    "insight": "Each part has length ½. Count the parts between M and N.",
    "check": "There are 7 parts between the two points.",
    "diagnostic": {
      "question": "Which step in reading the number line needs practice?",
      "choices": {
        "concept": {
          "label": "Finding the size of a step",
          "task": "Divide the length 6 into 12 equal parts."
        },
        "carelessness": {
          "label": "Counting parts, not marks",
          "task": "Count the spaces from M to N."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Find M and N separately and subtract."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-cayley-contest-5": {
    "practiceCard": "organized-listing",
    "insight": "She runs on the even dates.",
    "check": "The dates are May 18, 20, 22 and 24.",
    "diagnostic": {
      "question": "Which step in counting the running days needs practice?",
      "choices": {
        "starting": {
          "label": "Listing the dates",
          "task": "Write the running dates from May 18 on.",
          "card": "organized-listing"
        },
        "carelessness": {
          "label": "Checking the last day",
          "task": "Decide whether she runs on May 25."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Count the running days from May 18 to June 1."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-cayley-contest-6": {
    "insight": "The number of chocolate cupcakes stays at 30, so the vanilla ones must also reach 30.",
    "check": "Adding 20 vanilla cupcakes gives 30 of each.",
    "diagnostic": {
      "question": "Which step in finding how many cupcakes to bake needs practice?",
      "choices": {
        "starting": {
          "label": "Finding both amounts",
          "task": "Compute 75% of 40 and the number that are vanilla."
        },
        "recognition": {
          "label": "Seeing what stays the same",
          "task": "Decide which of the two amounts changes."
        },
        "carelessness": {
          "label": "Using the new total",
          "task": "Half of the new total is 30, not half of 40."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Solve the problem if 60% of the 40 cupcakes were chocolate."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-cayley-contest-8": {
    "insight": "Moving left lowers x, and moving down lowers y.",
    "check": "4 − 5 = −1 and 2 − 6 = −4.",
    "diagnostic": {
      "question": "Which step in shifting the point needs practice?",
      "choices": {
        "concept": {
          "label": "Matching directions and coordinates",
          "task": "Decide which coordinate each move changes and in which direction."
        },
        "carelessness": {
          "label": "Subtracting past zero",
          "task": "Compute 4 − 5 and 2 − 6 with their signs."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Find the point that lands on (4, 2) after the same two shifts."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-cayley-contest-9": {
    "practiceCard": "prism-pyramid-volumes",
    "insight": "The product of the three areas is the square of the volume.",
    "check": "The edges are 3, 4 and 5: the areas are 12, 20 and 15.",
    "diagnostic": {
      "question": "Which step in finding the volume needs practice?",
      "choices": {
        "starting": {
          "label": "Naming the edges",
          "task": "Write each area as a product of two edges."
        },
        "recognition": {
          "label": "Multiplying the areas",
          "task": "Find what the product of all three areas means.",
          "card": "prism-pyramid-volumes"
        },
        "carelessness": {
          "label": "Not stopping at 3600",
          "task": "Take the square root of the product of the areas."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Find the volume if the areas are 6, 10 and 15."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-cayley-contest-10": {
    "practiceCard": "averages-to-totals",
    "insight": "When the mean of three numbers goes up by 1, their sum goes up by 3. Only one card changes at a time.",
    "check": "The new numbers are 6, 10 and 11.",
    "diagnostic": {
      "question": "Which step in finding the hidden number needs practice?",
      "choices": {
        "concept": {
          "label": "Turning the mean into a total",
          "task": "Find how much the sum of three numbers changes when the mean rises by 1.",
          "card": "averages-to-totals"
        },
        "recognition": {
          "label": "Watching one card",
          "task": "Notice that the flip of the 8 changes only that card."
        },
        "carelessness": {
          "label": "Raising by 3, not 1",
          "task": "Check the mean of 3, 7, 8 and of the numbers after each flip."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Solve the problem with four cards on the table."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-cayley-contest-11": {
    "practiceCard": "angle-chasing",
    "insight": "Angles ACD and DCE together make the right angle at C, and AC makes equal angles with AB and DC.",
    "check": "Angle ACD equals angle BAC, 42°.",
    "diagnostic": {
      "question": "Which step in finding angle DCE needs practice?",
      "choices": {
        "starting": {
          "label": "Using parallel sides",
          "task": "Find angle ACD from angle BAC.",
          "card": "angle-chasing"
        },
        "concept": {
          "label": "Using the right angle at C",
          "task": "Write angle ACE as the sum of two angles."
        },
        "carelessness": {
          "label": "Another route",
          "task": "Find angle ACB in triangle ABC and compare it with angle DCE."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Explain why angles DCE and ACB are always equal in this picture."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-cayley-contest-13": {
    "practiceCard": "similar-figures-ratios",
    "insight": "Doubling every length multiplies an area by 4, so K is never needed.",
    "check": "The area with radius 2K is 4πK², and πK² is 15π.",
    "diagnostic": {
      "question": "Which step in finding the area of the larger circle needs practice?",
      "choices": {
        "concept": {
          "label": "Scaling areas",
          "task": "Say how the area changes when the radius doubles.",
          "card": "similar-figures-ratios"
        },
        "carelessness": {
          "label": "Squaring the 2",
          "task": "Expand (2K)²."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Find the area of a circle with radius 3K."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-cayley-contest-14": {
    "practiceCard": "proportion-properties",
    "insight": "The left side is 2 · (m/n) − 1, so the equation has the ratio m/n as its only unknown.",
    "check": "With m = 4 and n = 5, the left side is (8 − 5)/5 = 3/5.",
    "diagnostic": {
      "question": "Which step in finding the ratio needs practice?",
      "choices": {
        "recognition": {
          "label": "Splitting the fraction",
          "task": "Write (2m − n)/n as two fractions.",
          "card": "proportion-properties"
        },
        "starting": {
          "label": "Clearing denominators",
          "task": "Cross-multiply and collect the terms with m."
        },
        "carelessness": {
          "label": "Reading the ratio",
          "task": "Check whether you found m/n or n/m."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Find m/n if (3m − n)/n = 1/2."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-cayley-contest-15": {
    "insight": "Go along the line in two ways. The three diameters are equal, so PR and SU also tell you the small overlaps.",
    "check": "With PQ = 11, RQ = 3 and TS = 3, so QT = 11 − 3 − 3 = 5.",
    "diagnostic": {
      "question": "Which step in finding the diameter needs practice?",
      "choices": {
        "starting": {
          "label": "Naming the overlap",
          "task": "Write RQ and TS with the diameter d and the length 8."
        },
        "concept": {
          "label": "Writing one equation",
          "task": "Express the diameter RS as RQ + QT + TS."
        },
        "carelessness": {
          "label": "Checking the order of the points",
          "task": "Mark P, R, Q, T, S, U on a line with their distances from P."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Solve the problem with PR = SU = 7 and QT = 4."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-cayley-contest-16": {
    "practiceCard": "special-right-triangles",
    "insight": "The first legs go northwest and northeast, so they are perpendicular and equally long. After an hour the boats are due east and west of each other.",
    "check": "The distance is the square root of 128 + 144, about 16.5. Rounded, it is 16.",
    "diagnostic": {
      "question": "Which step in finding the distance between the boats needs practice?",
      "choices": {
        "starting": {
          "label": "Drawing the paths",
          "task": "Mark both boats after one hour.",
          "card": "special-right-triangles"
        },
        "concept": {
          "label": "Finding the final triangle",
          "task": "Use the east-west distance after one hour and the 12 km north.",
          "card": "pythagorean-theorem"
        },
        "carelessness": {
          "label": "Rounding at the end",
          "task": "Compare 272 with 16.5 squared."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Find the distance if the Tuna had continued north for only 45 minutes."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-cayley-contest-17": {
    "practiceCard": "numeral-as-polynomial",
    "insight": "A two-digit number less the sum of its digits is 9 times the tens digit.",
    "check": "Of the choices, only 54 is a multiple of 9. For example, 63 − 9 = 54.",
    "diagnostic": {
      "question": "Which step in finding a possible value of n − s needs practice?",
      "choices": {
        "starting": {
          "label": "Writing the digits",
          "task": "Write n as 10a + b and s as a + b.",
          "card": "numeral-as-polynomial"
        },
        "recognition": {
          "label": "Testing for multiples of 9",
          "task": "Find which choices have a digit sum divisible by 9."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "List every two-digit n with n − s = 54."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-cayley-contest-18": {
    "practiceCard": "small-cases-pattern",
    "insight": "After an even number of jumps the sum of the coordinates is even. Every such point within 6 jumps can be reached.",
    "check": "After 1, 2 and 3 jumps the numbers of points are 4, 9 and 16, so after 6 jumps there are 49.",
    "diagnostic": {
      "question": "Which step in counting the possible points needs practice?",
      "choices": {
        "starting": {
          "label": "Trying fewer jumps",
          "task": "Draw the points possible after 1 jump and after 2 jumps.",
          "card": "small-cases-pattern"
        },
        "concept": {
          "label": "Using parity",
          "task": "Decide how the sum of the coordinates changes with each jump."
        },
        "recognition": {
          "label": "Seeing a tilted square",
          "task": "Turn the picture by 45° and count rows of points."
        },
        "carelessness": {
          "label": "Including the center",
          "task": "Check that he can be back at (0, 0) after 6 jumps."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Count the points possible after 5 jumps."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-cayley-contest-19": {
    "practiceCard": "averages-to-totals",
    "insight": "The total of the first three rolls is 9, so 9 + a + b + c must be a multiple of 6.",
    "check": "The totals 3, 9 and 15 come in 1, 25 and 10 ways.",
    "diagnostic": {
      "question": "Which step in counting the triples needs practice?",
      "choices": {
        "starting": {
          "label": "Turning means into totals",
          "task": "Write the condition for the total of all six rolls.",
          "card": "averages-to-totals"
        },
        "concept": {
          "label": "Listing possible totals",
          "task": "Find which totals from 3 to 18 work.",
          "card": "casework-method"
        },
        "carelessness": {
          "label": "Counting ordered triples",
          "task": "Count each set of three numbers with all its orders."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Count the triples if the mean of the first three rolls were 4."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-cayley-contest-20": {
    "practiceCard": "base-conversion",
    "insight": "With A to E as the digits 0 to 4, the strings are the numbers from 0 to 3124 in base 5.",
    "check": "The first string is the number 0, so the 2026th is 2025, which is DBBAA.",
    "diagnostic": {
      "question": "Which step in finding the 2026th string needs practice?",
      "choices": {
        "recognition": {
          "label": "Seeing a base 5 count",
          "task": "Match AAAAA, AAAAB, AAAAC with numbers.",
          "card": "base-conversion"
        },
        "carelessness": {
          "label": "Starting at zero",
          "task": "Decide which number the 2026th string stands for."
        },
        "starting": {
          "label": "Another route",
          "task": "Count how many strings start with A, B and C, and continue letter by letter."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Find the 100th string."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-cayley-contest-21": {
    "practiceCard": "circle-basics",
    "insight": "Join the centers. The shaded region is the square less four quarter circles, which make one whole circle.",
    "check": "The square has side 16, the diameter, not 8.",
    "diagnostic": {
      "question": "Which step in finding the shaded area needs practice?",
      "choices": {
        "starting": {
          "label": "Drawing the square of centers",
          "task": "Find its side from the radii.",
          "card": "circle-basics"
        },
        "concept": {
          "label": "Subtracting the sectors",
          "task": "Find what part of each circle lies in the square.",
          "card": "area-by-pieces"
        },
        "carelessness": {
          "label": "Rounding",
          "task": "Compute 256 − 64π to one decimal place."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Find the area with radius 5."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-cayley-contest-22": {
    "practiceCard": "inclusion-exclusion",
    "insight": "The more people bought both, the fewer bought a drink. The bound on drinks decides the answer.",
    "check": "With x = 12, 41 people bought a drink, 12 bought both and 24 bought neither: 47 + 41 − 12 + 24 = 100.",
    "diagnostic": {
      "question": "Which step in finding the largest overlap needs practice?",
      "choices": {
        "starting": {
          "label": "Writing the total",
          "task": "Combine popcorn, drink, both and neither to make 100.",
          "card": "inclusion-exclusion"
        },
        "concept": {
          "label": "Using the bound on drinks",
          "task": "Turn \"more than 40\" into a bound on x."
        },
        "carelessness": {
          "label": "Reading \"more than\"",
          "task": "Decide whether exactly 40 is allowed."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Find the largest x if more than 35 people bought a drink."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-cayley-contest-23": {
    "practiceCard": "casework-method",
    "insight": "The four numbers split into two pairs in which one is twice the other. Compare their sizes to cut down the ways to pair them.",
    "check": "For r = 25 the numbers are 29, 74, 37 and 58. For r = 41 they are 61, 122, 53 and 106.",
    "diagnostic": {
      "question": "Which step in finding the values of r needs practice?",
      "choices": {
        "starting": {
          "label": "Pairing the expressions",
          "task": "List the three ways to split the four expressions into two pairs.",
          "card": "casework-method"
        },
        "concept": {
          "label": "Using both equations",
          "task": "For one pair, solve for r, and then test the other pair."
        },
        "recognition": {
          "label": "Comparing sizes",
          "task": "Notice that 3r − 1 is always larger than 3r − 17, by 16."
        },
        "carelessness": {
          "label": "Checking all conditions",
          "task": "Check that p, q and r are distinct and positive."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Verify both values of r by naming p and q."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-cayley-contest-24": {
    "practiceCard": "prism-pyramid-volumes",
    "insight": "Each slice cuts off a triangular pyramid along the edge CF. The two pyramids overlap in a smaller one that is similar to both.",
    "check": "Each pyramid has volume 9 and the overlap has volume 9/4, so 63/4 is removed at each edge.",
    "diagnostic": {
      "question": "Which step in finding the volume that is left needs practice?",
      "choices": {
        "starting": {
          "label": "Finding the first pyramid",
          "task": "Take CF as its height and a triangle on a face of the cube as its base.",
          "card": "prism-pyramid-volumes"
        },
        "concept": {
          "label": "Finding the overlap",
          "task": "Show that G and H are midpoints, and describe the solid inside both pyramids.",
          "card": "similar-figures-ratios"
        },
        "recognition": {
          "label": "Subtracting the overlap once",
          "task": "Combine the volumes of the two pyramids and their common part."
        },
        "carelessness": {
          "label": "Using all four edges",
          "task": "Multiply the volume removed at one edge by 4."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Compute the volume left if the cube had side 12."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-cayley-contest-25": {
    "practiceCard": "arithmetic-series",
    "insight": "The remaining sum has k as a factor after doubling, so k divides 1638. The size of the sum then limits k to a short range.",
    "check": "For k = 26, 1 to 52 has sum 1378 and 559 is erased. For k = 39, 3081 − 2262 = 819.",
    "diagnostic": {
      "question": "Which step in finding the values of k needs practice?",
      "choices": {
        "starting": {
          "label": "Writing the remaining sum",
          "task": "Let m be the first erased number and add both series.",
          "card": "arithmetic-series"
        },
        "concept": {
          "label": "Factoring",
          "task": "Take k out of the equation and list the factors of 1638.",
          "card": "factor-pair-counting"
        },
        "recognition": {
          "label": "Bounding k",
          "task": "Find the smallest and the largest sum that can remain for each k.",
          "card": "bounding-diophantine"
        },
        "carelessness": {
          "label": "Checking m",
          "task": "Verify that m is an integer from 1 to k + 1."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Find which numbers are erased for k = 26."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-fermat-contest-1": {
    "insight": "Four calculators are two sets of two.",
    "check": "One calculator costs 15 dollars, so four cost 60 dollars.",
    "diagnostic": {
      "question": "Which step in finding the cost needs practice?",
      "choices": {
        "starting": {
          "label": "Doubling",
          "task": "Compare 4 calculators with 2."
        },
        "carelessness": {
          "label": "Using the unit price",
          "task": "Find the cost of one and multiply by 4."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Find the cost of 7 calculators."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-fermat-contest-2": {
    "insight": "Take out 101 in the numerator: 101² − 101 = 101 · 100.",
    "check": "The numerator is 10201 − 101 = 10100.",
    "diagnostic": {
      "question": "Which step in simplifying the fraction needs practice?",
      "choices": {
        "recognition": {
          "label": "Seeing the common factor",
          "task": "Write both terms of the numerator as multiples of 101."
        },
        "carelessness": {
          "label": "Subtracting before dividing",
          "task": "Do not cancel 100 with only one term."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Evaluate (57² − 57)/56 without a calculator."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-fermat-contest-3": {
    "insight": "An increase of 50% adds half of the original amount.",
    "check": "24 + 12 = 36.",
    "diagnostic": {
      "question": "Which step in finding the new membership needs practice?",
      "choices": {
        "concept": {
          "label": "Meaning of the increase",
          "task": "Find 50% of 24 and decide what to do with it."
        },
        "carelessness": {
          "label": "Not doubling",
          "task": "Compare a 50% increase with a 100% increase."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Find the membership in the third year after another 50% increase."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-fermat-contest-4": {
    "practiceCard": "periodic-sequences",
    "insight": "Two neighboring groups of three share two squares, so the squares repeat every three.",
    "check": "The row is 3, 5, 16, 3, 5, 16, 3.",
    "diagnostic": {
      "question": "Which step in filling in the squares needs practice?",
      "choices": {
        "starting": {
          "label": "Finding the next square",
          "task": "Use the group 5, 16 and the first empty square."
        },
        "recognition": {
          "label": "Seeing the repetition",
          "task": "Compare the first square with the fourth.",
          "card": "periodic-sequences"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Find the number in the 100th square if the row continued."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-fermat-contest-5": {
    "practiceCard": "exponent-laws",
    "insight": "The number of 4s is the total divided by 4, which is 4².",
    "check": "64 ÷ 4 = 16.",
    "diagnostic": {
      "question": "Which step in counting the 4s needs practice?",
      "choices": {
        "concept": {
          "label": "Dividing the power",
          "task": "Find 4³ ÷ 4.",
          "card": "exponent-laws"
        },
        "carelessness": {
          "label": "Not multiplying base and exponent",
          "task": "Compute 4³ as 4 · 4 · 4, not 4 · 3."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Find how many 5s must be added to make 5⁴."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-fermat-contest-6": {
    "insight": "Two bananas cost as much as one apple, so the fruit costs the same as 8 apples.",
    "check": "With apples at 2 dollars and bananas at 1 dollar, the total is 8 + 8 = 16 dollars.",
    "diagnostic": {
      "question": "Which step in finding the cost of an apple needs practice?",
      "choices": {
        "starting": {
          "label": "Using one kind of fruit",
          "task": "Replace the 8 bananas by apples of the same cost."
        },
        "carelessness": {
          "label": "Answering for the apple",
          "task": "Check whether you found the cost of a banana or of an apple."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Find the cost of an apple if a banana cost one third as much."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-fermat-contest-7": {
    "insight": "The bars are 6, 3 and 1 steps high, so the 30 birds are 10 equal steps.",
    "check": "One step is 3 birds: 18 robins, 9 cardinals and 3 blue jays.",
    "diagnostic": {
      "question": "Which step in reading the bar graph needs practice?",
      "choices": {
        "starting": {
          "label": "Counting steps",
          "task": "Write the height of each bar in grid steps."
        },
        "concept": {
          "label": "Finding the scale",
          "task": "Divide the 30 birds by the total number of steps."
        },
        "carelessness": {
          "label": "Counting from the axis",
          "task": "Check that you counted spaces and not lines."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Find the number of robins if 50 birds were observed."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-fermat-contest-8": {
    "insight": "Going one step out from the middle on each side keeps the sum the same.",
    "check": "For 1, 2, 3, 4 the value is 5 − 5 = 0.",
    "diagnostic": {
      "question": "Which step in evaluating the expression needs practice?",
      "choices": {
        "starting": {
          "label": "Using one letter",
          "task": "Write the four integers as a, a + 1, a + 2 and a + 3."
        },
        "carelessness": {
          "label": "Testing an example",
          "task": "Put in 1, 2, 3 and 4."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Find ad − bc for the same four integers."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-fermat-contest-9": {
    "practiceCard": "similar-figures-ratios",
    "insight": "When the sides are multiplied by k, the area is multiplied by k². So the new area is 10 times a perfect square.",
    "check": "Of the choices only 90 = 10 · 9 works, with sides tripled.",
    "diagnostic": {
      "question": "Which step in finding a possible area needs practice?",
      "choices": {
        "concept": {
          "label": "Scaling the area",
          "task": "Find the new area if the sides are doubled and if they are tripled.",
          "card": "similar-figures-ratios"
        },
        "carelessness": {
          "label": "Requiring a square factor",
          "task": "Divide each choice by 10 and look for a perfect square."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Find the next possible area after 90."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-fermat-contest-10": {
    "practiceCard": "basic-probability",
    "insight": "Whatever the six-sided die shows, exactly one of the 8 faces of the other die matches it.",
    "check": "There are 6 matching pairs out of 48.",
    "diagnostic": {
      "question": "Which step in finding the probability of a match needs practice?",
      "choices": {
        "starting": {
          "label": "Counting the outcomes",
          "task": "Count all pairs of results and those that match.",
          "card": "basic-probability"
        },
        "recognition": {
          "label": "Looking at one die first",
          "task": "Fix the result of the six-sided die."
        },
        "carelessness": {
          "label": "Checking both dice",
          "task": "Decide which numbers can appear on both dice."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Find the probability that the eight-sided die shows the larger number."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-fermat-contest-11": {
    "insight": "Three times the distance at four times the speed takes three quarters of the time.",
    "check": "The helicopter averages 250 km/h, and 1500 ÷ 250 = 6.",
    "diagnostic": {
      "question": "Which step in finding the flight time needs practice?",
      "choices": {
        "starting": {
          "label": "Finding the speeds",
          "task": "Compute Maria's average speed and multiply it by 4."
        },
        "recognition": {
          "label": "Comparing ratios",
          "task": "Compare the two distances and the two speeds without computing them."
        },
        "carelessness": {
          "label": "Dividing the right way",
          "task": "Check that time is distance divided by speed."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Find the flight time for 2000 km."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-fermat-contest-12": {
    "practiceCard": "fencepost-counting",
    "insight": "The sum of three consecutive integers is 3 times the middle one.",
    "check": "The smallest sum is 1 + 2 + 3 = 6 and the largest is 32 + 33 + 34 = 99.",
    "diagnostic": {
      "question": "Which step in counting the sums needs practice?",
      "choices": {
        "starting": {
          "label": "Writing the sum",
          "task": "Use the middle integer as the letter."
        },
        "carelessness": {
          "label": "Checking the ends",
          "task": "Decide whether 3 and 99 can be written this way.",
          "card": "fencepost-counting"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Count the positive integers less than 100 that are sums of five consecutive positive integers."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-fermat-contest-13": {
    "practiceCard": "pythagorean-theorem",
    "insight": "Drop a perpendicular from E to BC. It makes a 6-8-10 triangle, so the long side is 8 + 6 + 8.",
    "check": "The rectangle is 8 by 22.",
    "diagnostic": {
      "question": "Which step in finding the long side needs practice?",
      "choices": {
        "starting": {
          "label": "Drawing a perpendicular",
          "task": "Draw the height of the rectangle through E.",
          "card": "pythagorean-theorem"
        },
        "concept": {
          "label": "Splitting the long side",
          "task": "Write BC with BF, the leg you found and ED."
        },
        "carelessness": {
          "label": "Using both 8s",
          "task": "Check that BF and ED are both counted."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Solve the problem with EF = 17 and the other lengths unchanged."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-fermat-contest-14": {
    "practiceCard": "calendar-problems",
    "insight": "Sundays are 7 days apart, so their numbers alternate between odd and even. Three even ones need five Sundays.",
    "check": "The Sundays are 2, 9, 16, 23 and 30, so 25 is two days after a Sunday.",
    "diagnostic": {
      "question": "Which step in finding the day of picture 25 needs practice?",
      "choices": {
        "concept": {
          "label": "Watching parity",
          "task": "Compare the numbers of two Sundays in a row.",
          "card": "calendar-problems"
        },
        "starting": {
          "label": "Placing the first Sunday",
          "task": "Find the first even Sunday so that two more, 14 days apart, still fit in 31."
        },
        "carelessness": {
          "label": "Counting on from Sunday",
          "task": "Count from 23 to 25."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Find the day of picture 1."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-fermat-contest-15": {
    "practiceCard": "number-of-divisors",
    "insight": "The equal ratios say that xy = 36.",
    "check": "The divisors of 36 are 1, 2, 3, 4, 6, 9, 12, 18 and 36.",
    "diagnostic": {
      "question": "Which step in counting the pairs needs practice?",
      "choices": {
        "starting": {
          "label": "Cross-multiplying",
          "task": "Write the two ratios as equal fractions."
        },
        "concept": {
          "label": "Counting divisors",
          "task": "Find how many choices there are for x.",
          "card": "number-of-divisors"
        },
        "carelessness": {
          "label": "Counting ordered pairs",
          "task": "Count (6, 6) once and pairs such as (4, 9) and (9, 4) separately."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Count the pairs if the ratios were x : 5 and 9 : y."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-fermat-contest-16": {
    "practiceCard": "equilateral-triangle-facts",
    "insight": "The sides of the equilateral triangle equal the sides of the square. So the triangles at the left and the right are isosceles.",
    "check": "Around P the angles are 60°, 75°, 75° and 150°, which add to 360°.",
    "diagnostic": {
      "question": "Which step in finding angle WPZ needs practice?",
      "choices": {
        "starting": {
          "label": "Marking equal lengths",
          "task": "Mark every segment equal to the side of the square.",
          "card": "equilateral-triangle-facts"
        },
        "concept": {
          "label": "Finding the isosceles triangle",
          "task": "Find the angles of triangle WXP.",
          "card": "isosceles-triangle"
        },
        "carelessness": {
          "label": "Going around P",
          "task": "Add the four angles at P.",
          "card": "angle-chasing"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Find angle WPZ if the triangle were drawn outside the square."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-fermat-contest-17": {
    "practiceCard": "cube-nets",
    "insight": "Only the third net has a 1, and the second has no 3. That decides which cube shows which number.",
    "check": "The bottom faces are 3, 8 and 3.",
    "diagnostic": {
      "question": "Which step in finding the bottom faces needs practice?",
      "choices": {
        "starting": {
          "label": "Placing the tops",
          "task": "Decide which cube shows 1, which 2 and which 3."
        },
        "concept": {
          "label": "Finding opposite faces",
          "task": "In a straight strip of the net, faces two apart are opposite.",
          "card": "cube-nets"
        },
        "carelessness": {
          "label": "Watching repeated numbers",
          "task": "Check that both 3s on the first cube face each other."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Find the three pairs of opposite faces of the second cube."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-fermat-contest-18": {
    "insight": "A difference is smallest when the first number is smallest and the second is largest.",
    "check": "The extremes are −4 − 17 = −21 and 11 − 9 = 2.",
    "diagnostic": {
      "question": "Which step in bounding x − y needs practice?",
      "choices": {
        "concept": {
          "label": "Finding the smallest difference",
          "task": "Choose x and y to make x − y as small as possible."
        },
        "starting": {
          "label": "Reversing −y",
          "task": "Write the bounds for −y from the bounds for y."
        },
        "carelessness": {
          "label": "Not subtracting matching ends",
          "task": "Test the bounds with x = 11 and y = 9."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Find the bounds for x + y and for y − x."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-fermat-contest-19": {
    "practiceCard": "drawing-without-replacement",
    "insight": "By symmetry the first ball does not matter. Then 3 balls share its color and 6 others share its pattern.",
    "check": "No other ball shares both, so the two groups do not overlap.",
    "diagnostic": {
      "question": "Which step in finding the probability needs practice?",
      "choices": {
        "starting": {
          "label": "Fixing the first ball",
          "task": "Count the remaining balls with its color and with its pattern."
        },
        "concept": {
          "label": "Multiplying along the draws",
          "task": "Find the probability for the second and third balls in one order.",
          "card": "drawing-without-replacement"
        },
        "carelessness": {
          "label": "Adding the other order",
          "task": "The color match can come second or third.",
          "card": "casework-method"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Find the probability that neither of the last two balls matches the first in color or pattern."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-fermat-contest-20": {
    "practiceCard": "double-counting",
    "insight": "Add the whole grid by rows and then by columns. Three equal sums equal four of them, so each is 0.",
    "check": "With all sums 0, the second column needs −6 and the last column needs −3 − d.",
    "diagnostic": {
      "question": "Which step in finding c − d needs practice?",
      "choices": {
        "recognition": {
          "label": "Adding the grid in two ways",
          "task": "Compare the total of the 3 rows with the total of the 4 columns.",
          "card": "double-counting"
        },
        "starting": {
          "label": "Filling the second column",
          "task": "Find the hidden number between 7 and −1."
        },
        "concept": {
          "label": "Using the second row",
          "task": "Write the number under the 3 with d, and use the sum of the second row."
        },
        "carelessness": {
          "label": "Solving for the difference",
          "task": "Look for c − d as a whole, since c and d are not determined."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Fill in a complete grid with d = 0 and check every sum."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-fermat-contest-21": {
    "practiceCard": "distance-midpoint",
    "insight": "The origin is the midpoint, so Q is (−x, −y). Put both points in the equation and add.",
    "check": "The points are (3, 12) and (−3, −12).",
    "diagnostic": {
      "question": "Which step in finding P needs practice?",
      "choices": {
        "starting": {
          "label": "Using the midpoint",
          "task": "Write the coordinates of Q with those of P.",
          "card": "distance-midpoint"
        },
        "concept": {
          "label": "Combining the equations",
          "task": "Add the two equations so that y disappears."
        },
        "carelessness": {
          "label": "Choosing P",
          "task": "Decide which of the two points lies above the x-axis."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Check both points in the equation of the parabola."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-fermat-contest-22": {
    "practiceCard": "complementary-counting",
    "insight": "Moving the strips together does not change the painted area. Then the unpainted part is one rectangle.",
    "check": "With n = 8 the unpainted part is 4 by 10, which is 40 of 520.",
    "diagnostic": {
      "question": "Which step in finding the number of strips needs practice?",
      "choices": {
        "recognition": {
          "label": "Looking at the unpainted part",
          "task": "Push all strips to two sides and describe what is left.",
          "card": "complementary-counting"
        },
        "starting": {
          "label": "Writing the area",
          "task": "Write the unpainted sides with n and set the area equal to 1/13 of the rectangle."
        },
        "concept": {
          "label": "Counting overlaps",
          "task": "If you add the strips, subtract the squares painted twice.",
          "card": "inclusion-exclusion"
        },
        "carelessness": {
          "label": "Rejecting a root",
          "task": "Check that n strips fit in the rectangle."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Solve the problem both ways."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-fermat-contest-24": {
    "practiceCard": "inclusion-exclusion",
    "insight": "The rocks that are both and those that are neither balance. So the grey and spotted counts add to exactly n.",
    "check": "The overlap can be any number from 0 up to the number of spotted rocks, 2n/7.",
    "diagnostic": {
      "question": "Which step in counting the pairs needs practice?",
      "choices": {
        "starting": {
          "label": "Adding the groups",
          "task": "Write n with the grey, the spotted, both and neither.",
          "card": "inclusion-exclusion"
        },
        "concept": {
          "label": "Using the ratio",
          "task": "Write the grey and spotted counts as 5t and 2t, and find n."
        },
        "recognition": {
          "label": "Bounding m",
          "task": "Decide the smallest and largest overlap for each t."
        },
        "carelessness": {
          "label": "Adding over t",
          "task": "Sum the numbers of choices from t = 15 to t = 42.",
          "card": "arithmetic-series"
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "List the pairs for t = 1."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  },
  "2026-fermat-contest-25": {
    "practiceCard": "constructive-counting",
    "insight": "The number 1 must be last and 7 is almost free. What is left is a small set of order conditions on 2, 3, 4, 5, 6, 8, 9 and 10.",
    "check": "Leave 7 until near the end: it only has to come before 1, so it multiplies the count by 9.",
    "diagnostic": {
      "question": "Which step in counting the arrangements needs practice?",
      "choices": {
        "starting": {
          "label": "Listing the conditions",
          "task": "Write which numbers must come before 1, 2, 3, 4 and 5."
        },
        "recognition": {
          "label": "Removing the easy numbers",
          "task": "Decide where 1 and 7 can go, and take them out of the count.",
          "card": "constructive-counting"
        },
        "concept": {
          "label": "Splitting into cases",
          "task": "Choose the last of the remaining numbers and count the rest.",
          "card": "casework-method"
        },
        "carelessness": {
          "label": "Taking the last two digits",
          "task": "The question asks only for the last two digits of N."
        },
        "different": {
          "label": "I attempted a different approach.",
          "task": "Count the arrangements of the integers from 1 to 6 with the same rule and check by listing."
        },
        "none": {
          "label": "None of these describes my difficulty."
        }
      }
    }
  }
};

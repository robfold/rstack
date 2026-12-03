# Comparison worksheet

Plan the metric and the stopping rule before reviewing any observations. The default metric is unique visitors who sign up divided by unique visitors who view a variant. Count team traffic separately. A CTA click rate can be the primary metric if the plan specified it.

## Plan the sample

1. Write the baseline rate p₁ and the smallest target rate p₂ worth distinguishing. Use different values strictly between zero and one. Let m = (p₁ + p₂)/2 and K be the number of pairwise comparisons. Three variants give K = 3.
2. For 80% power and a 5% family-wise error rate, get a = Φ⁻¹(1 − 0.05/(2K)) and b = Φ⁻¹(0.8) from a normal quantile table or a spreadsheet. For three variants, a ≈ 2.394 and b ≈ 0.842.
3. The estimated number of visitors **per variant** is the ceiling of [(a√(2m(1−m)) + b√(p₁(1−p₁) + p₂(1−p₂)))/(p₁−p₂)]². Multiply the per-variant count by the number of variants and the expected cost per visitor. If the budget cannot support that sample, change the question or report the limit before launch.

## Compare the observations

1. Enter one row for each unique variant ID with visitors n, conversions x and spend. Use whole counts with 0 ≤ x ≤ n. Separate absent spend from zero. If a variant is missing or has fewer than the planned visitors, or has zero visitors, report **UNDECIDED**.
2. For each row calculate r = x/n. The cost per signup is spend/signups when both spend and a positive signup count are known. For a 95% Wilson interval use z = 1.96 and d = 1 + z²/n. The center is (r + z²/(2n))/d and the half-width is z√(r(1−r)/n + z²/(4n²))/d. Report the center minus and plus that half-width.
3. For each pair calculate pooled rate q = (x₁+x₂)/(n₁+n₂). The standard error is √(q(1−q)(1/n₁+1/n₂)). If the error is zero the rates coincide. Otherwise calculate |r₁−r₂| divided by this error and compare with a from the planning step. A value above a distinguishes the pair. Record which rate is higher.
4. After the sample minimum is met, report **BELOW_BAR** if even the highest rate misses the prespecified minimum rate. Otherwise report **WINNER** only if the leading rate beats every other rate. Report **TIE** when it does not. If the winning interval extends below the minimum rate, mark the decision provisional. A signup measures interest; record any later purchase evidence separately.

Keep the counts, intervals, pairwise results, dated decision and losing angles together. Flag any calculation you have not checked.

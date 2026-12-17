// Each row is a distinct exercise. The right answer is stored first here,
// then moved to a stable position when the bank is built.
function expandBank(sets){
 const add=(id,rows)=>{
  let set=sets.find(s=>s.id===id)
  for(const [label,c,q,options,why] of rows){
   const o=options.split('|'), k=(set.questions.length*7+2)%o.length
   o.splice(k,0,o.shift())
   set.questions.push([label,c,q,o,k,why])
  }
 }
 const judgement=[
 ['Accessibility','A candidate cannot open your timed document with a screen reader. You control the clock but need approval for an alternative format.','Pause the clock, ask what works and secure an approved accessible copy.|Send the same file as an image.|Continue the timer while support investigates.','Protect the candidate’s working time and confirm the alternative meets their needs.'],
 ['Delegation','A new starter wants to help with a report due tomorrow. You must sign off every figure.','Assign a defined section with a worked example and a review point today.|Delegate the entire file and look at it tomorrow.|Keep every task to yourself.','An early check protects the deadline while giving the colleague meaningful work.'],
 ['Independence','You are scoring supplier bids. Your sibling works for one bidder. The chair is unaware.','Disclose the relationship privately and step back pending direction.|Give the bidder an unusually low score.|Continue without mentioning it because you feel impartial.','Disclosure lets the chair manage both actual and perceived bias.'],
 ['Escalation','A dashboard shows a sudden outage. Customers report failures, but the monitoring team suspects a display bug. You own incident triage.','Start the incident process, capture customer evidence and check service health in parallel.|Wait for a conclusive diagnosis before logging anything.|Tell everyone the service has failed entirely.','Multiple signals warrant investigation. Separate observed symptoms from an unverified diagnosis.'],
 ['Inclusion','In a design meeting two people dominate. The analyst who ran the experiment has tried twice to speak.','Pause to invite the analyst’s findings before choosing a design.|Proceed with the majority view.|Ask for written feedback only after launch.','The missing evidence could affect the decision, so create room for it now.'],
 ['Research quality','A pilot increased conversions among ten volunteers. Sales wants to claim the change works for all customers.','Report the pilot result with sample limitations and propose a broader test.|Approve the claim because conversions rose.|Discard all pilot observations.','A small self-selected sample supports further investigation, not a population-wide promise.'],
 ['Handover','Your shift ends in five minutes. A client issue is open and your replacement is online.','Send a concise status, next action and deadline, then confirm ownership.|Leave the ticket open without a note.|Mark the issue resolved to clear your queue.','A handover needs both context and a named person who accepts the next step.'],
 ['Correction','A junior colleague makes an arithmetic slip during an internal meeting. The group is about to approve a budget on that basis.','Ask to reconcile the totals together before approval.|Wait until next week to mention it privately.|Challenge the colleague’s competence in front of the group.','Correct the material figure promptly while keeping attention on the calculation.'],
 ['Data quality','Two regions use different definitions of an active account. You need a national trend today.','Show the regions separately with definitions while reconciling a common measure.|Add both figures without qualification.|Use the larger region as the national figure.','Separate figures allow a useful update without pretending the measures are comparable.'],
 ['Learning','Your first task involves software you have never used. An approved sandbox and guide are available.','Try the worked example in the sandbox and bring specific questions to a colleague.|Experiment in the production file.|Ask a colleague to complete the entire task indefinitely.','A controlled first attempt builds skill without risking live data.'],
 ['Resource planning','A colleague is absent and two teams need the same testing room. One booking has a fixed external deadline.','Confirm the deadline and negotiate a replacement slot for the flexible team.|Cancel both sessions.|Give the room to whoever asks most often.','Verify the constraint and protect both teams’ ability to finish.'],
 ['Quality assurance','The reviewer is unavailable. Your process requires independent approval before release.','Find an authorised substitute and flag any resulting delay.|Approve it yourself because you checked twice.|Publish now and seek approval tomorrow.','A second check by the author does not provide independent review.']
 ]
 add('judgement',judgement.map(([l,c,o,w])=>[l,c,'Which response is strongest?',o,w]))
 const verbal=[
 ['Exception','All offices except Leeds close on Monday. Leeds opens from noon.','No office opens on Monday.',1,'Leeds opens at noon.'],
 ['Time','The board approved the plan in March. Implementation followed in June.','The plan was approved before implementation.',0,'March precedes June in the stated sequence.'],
 ['Comparison','West shipped more parcels than East. North shipped fewer than West.','North shipped fewer than East.',2,'East and North are both below West. Their order is unknown.'],
 ['Quantifiers','Some consultants on this team speak Italian. All Italian speakers in the team take client calls.','At least one consultant on this team takes client calls.',0,'The Italian-speaking consultants fall within the call-taking group.'],
 ['Eligibility','Applicants must supply a reference to qualify. Ravi supplied a reference.','Ravi qualified.',2,'The reference is necessary but other conditions may apply.'],
 ['Precision','Exactly 15 of the 60 desks are reserved. Every other desk is available.','Half of the desks are available.',1,'45 of 60 desks are available, which is three quarters.'],
 ['Causation','The café added outdoor tables in May. Sales rose in June.','The tables caused the sales increase.',2,'Sequence alone cannot identify the cause.'],
 ['Policy','Staff may submit receipts digitally or on paper. Either format is accepted.','Paper receipts are prohibited.',1,'The policy explicitly permits paper.'],
 ['Coverage','Each evening shift has a supervisor. Thursday has an evening shift.','A supervisor is assigned on Thursday evening.',0,'The rule covers every evening shift, including Thursday.'],
 ['Dates','The museum closes for the entire month of May and reopens on 1 June.','Visitors can enter on 31 May.',1,'The closure includes the last day of May.'],
 ['Rates','Sales per branch rose by 5%. The number of branches changed.','Total sales rose.',2,'A fall in branch count could more than offset the higher average.'],
 ['Counting','Exactly six managers attended. Four arrived by rail and the other two walked.','More managers came by rail than on foot.',0,'Four is greater than two.']
 ]
 add('verbal',verbal.map(([l,c,q,k,w])=>[l,c,'Statement: '+q,['True','False','Cannot say'],k,w]).map(([l,c,q,o,k,w])=>{
  // Keep truth scales in their conventional order below.
  return [l,c,q,[o[k],...o.filter((_,i)=>i!==k)].join('|'),w]
 }))
 for(let q of sets.find(s=>s.id==='verbal').questions.slice(-verbal.length)){
  const value=q[3][q[4]];q[3]=['True','False','Cannot say'];q[4]=q[3].indexOf(value)
 }
 const critical=sets.find(s=>s.id==='critical').questions
 const scale=['True','Probably true','Insufficient data','Probably false','False']
 for(const [c,q,k,w] of [
 ['A bag contains 19 red chips and one blue chip. A chip is drawn uniformly.','The chip is blue.',3,'One chance in twenty makes blue unlikely but possible.'],
 ['Of 300 surveyed customers, 240 use the app daily. A survey respondent is chosen uniformly.','The chosen customer uses the app daily.',1,'240 out of 300 is 80%.'],
 ['All returned devices were tested. No test result was recorded.','Most returned devices passed.',2,'Testing does not reveal how many passed.'],
 ['Exactly five of eight shortlisted candidates were interviewed.','At least one shortlisted candidate was not interviewed.',0,'Three people remain outside the interviewed group.'],
 ['Every seat on the flight was sold before noon.','One seat remained unsold at noon.',4,'Every seat had already been sold.']
 ])critical.push(['Inference',c,'Assess this inference. '+q,scale,k,w])
 for(const [label,choices,rows] of [
 ['Assumptions',['Assumed','Not assumed'],[
 ['“Send reminders by text so fewer people miss meetings.”','Some invitees can receive text messages.',0,'Without any reachable invitees, the proposed mechanism cannot work.'],
 ['“Extend weekend hours to attract visitors.”','Most weekday visitors dislike the current hours.',1,'Additional weekend demand could come entirely from new visitors.'],
 ['“Use the spare room for the workshop to avoid rental costs.”','The spare room can accommodate the workshop.',0,'If the room is unusable, it cannot replace the rental.'],
 ['“Publish a glossary so readers understand our terms.”','Every reader is unfamiliar with every term.',1,'A glossary can help even a few readers with a single term.']]],
 ['Deduction',['Follows','Does not follow'],[
 ['No temporary badge opens the archive. Lin’s badge opens it.','Lin’s badge is not temporary.',0,'Opening the archive excludes a temporary badge.'],
 ['Every export is logged. A file was logged.','The file was exported.',1,'Other events could also be logged.'],
 ['Some invoices are overdue. Every overdue invoice is reviewed.','Some invoices are reviewed.',0,'The overdue invoices provide at least one example.'],
 ['No red folder is sealed. No blue folder is red.','All blue folders are sealed.',1,'The rule says nothing about sealing blue folders.']]],
 ['Interpretation',['Supported','Not supported'],[
 ['A random audit found 49 correctly labelled boxes out of 50.','Most boxes in the sample were labelled correctly.',0,'The conclusion stays within the sample.'],
 ['Costs fell in the quarter when the team moved offices.','The move was the sole cause of the fall.',1,'Other changes were not controlled for.'],
 ['Two independent counters both recorded 85 visitors, against a target of 80.','The recorded attendance beat the target.',0,'Both counts exceed 80.'],
 ['A survey invited only existing subscribers. Most respondents liked the product.','Most non-subscribers also liked it.',1,'Non-subscribers were excluded.']]],
 ['Evaluation of arguments',['Strong','Weak'],[
 ['Should the warehouse buy a backup generator to reduce spoilage?','Yes. Verified outage losses last year exceeded the annual cost of reliable backup power.',0,'This directly compares the relevant loss and cost.'],
 ['Should the library extend hours to improve access?','Yes. The architect of the building won an award.',1,'An award says nothing about access hours.'],
 ['Should the team replace its scheduling tool to save time?','No. A representative trial showed the replacement doubled booking time.',0,'Measured task time directly addresses the stated objective.'],
 ['Should the café add seating to reduce queues?','No. The owner prefers blue signs.',1,'Sign colour has no demonstrated connection to seating or queues.']]]
 ])for(const [c,q,k,w] of rows)critical.push([label,c,label==='Evaluation of arguments'?'Assess this argument. '+q:label==='Assumptions'?'Is this assumed? '+q:'Assess this conclusion. '+q,choices,k,w])
 add('numerical',[
 ['Capacity','Two lines make 48 and 72 units per hour. Both run for 5 hours.','How many units are produced?','600|480|720|540','Add the rates, then multiply 120 by 5.'],
 ['Index','Base year sales were £320k. This year sales are £400k.','With the base set to 100, what is this year’s index?','125|80|120|150','400 ÷ 320 × 100 = 125.'],
 ['Discount','A £250 item is reduced by 20%, then another 10%.','Final price?','£180|£175|£190|£200','Multiply by 0.8 then 0.9. The second discount applies to £200.'],
 ['Product mix','A store sells 80 standard units at £15 and 20 premium units at £30.','Average selling price?','£18|£22.50|£20|£16','Total receipts are £1,800 across 100 units.'],
 ['Budget split','A £96,000 budget is shared in the ratio 2 : 3 : 7.','How much goes to the largest team?','£56,000|£48,000|£64,000|£42,000','Each of 12 parts is worth £8,000. Multiply by 7.'],
 ['Inventory','Opening stock 420. Deliveries 125. Sales 230. Damaged stock removed 15.','Closing stock?','300|315|330|290','420 + 125 − 230 − 15 = 300.'],
 ['Productivity','Quarter 1 · 24 staff, 720 cases\nQuarter 2 · 30 staff, 990 cases','Change in cases per person?','+10%|+25%|+37.5%|+3%','The rate rose from 30 to 33, a gain of 3 on 30.'],
 ['Conversion','A site has 8,000 visits. 15% start checkout and 60% of those pay.','How many purchases?','720|1,200|480|800','8,000 × 0.15 × 0.60 = 720.'],
 ['Variance','Plan £75k. Actual cost £69k.','How far below plan was actual cost as a percentage of plan?','8%|6%|8.7%|12%','Divide the £6k shortfall by £75k.'],
 ['Time','An analyst processes 18 forms every 24 minutes.','At that rate, how long for 75 forms?','100 min|90 min|80 min|120 min','Multiply 75 by 24/18 minutes per form.'],
 ['Median','Delivery times in hours: 7, 12, 2, 5, 11, 6.','Median time?','6.5|7|7.5|6','Sort to 2, 5, 6, 7, 11, 12 and average the middle pair.'],
 ['Reverse change','A team has 64 members after a 20% reduction.','Original headcount?','80|76|84|78','64 is 80% of the original. Divide by 0.8.']
 ])
 add('patterns',[
 ['Rotation','↘   ↙   ↖   ↗','Next arrow?','↘|↙|↖|↑','Rotate a quarter turn clockwise each time.'],
 ['Alternation','1   4   8   11   22   25','Next number?','50|28|47|52','Alternate adding 3 and doubling.'],
 ['Matrix','2  3  6\n4  5  20\n6  7  ?','Complete the final row.','42|13|36|49','Multiply the first two entries in each row.'],
 ['Letters','A   C   F   J   O','Next letter?','U|T|V|R','Letter positions increase by 2, 3, 4, 5, then 6.'],
 ['Movement','▲■●   ■●▲   ●▲■','Next group?','▲■●|■●▲|●■▲|■▲●','Move the left symbol to the end each time.'],
 ['Growth','1   1   2   3   5   8','Next number?','13|11|16|15','Add the previous two terms.'],
 ['Difference','100   99   95   86   70','Next number?','45|54|50|34','Subtract consecutive squares. The next subtraction is 25.'],
 ['Pairing','A1   B2   D4   H8','Next pair?','P16|O16|P12|I9','Double both the letter position and number.'],
 ['Matrix','□ ○ ▲\n▲ □ ○\n○ ▲ ?','Complete the last row.','□|▲|○|●','Each row shifts one step right.'],
 ['Alternation','90   30   32   16   18   6   8','Repeat the four operations. Next number?','4|10|2|6','Divide by 3, add 2, divide by 2, add 2. The next step halves 8.'],
 ['Symmetry','AB → ABBA\nBC → BCCB','Transform CA.','CAAC|CACA|ACCA|CCAA','Append the reversed pair.'],
 ['Interleaving','1   81   4   27   9   9   16   ?','Missing number?','3|25|6|1','Even positions divide by three. Odd positions are squares.']
 ])
 add('probability',[
 ['Independence','Two fair coins are flipped independently.','Chance of exactly one head?','1/2|1/3|1/4|3/4','HT and TH are two of four equally likely pairs.'],
 ['Expectation','A game pays £9 on a six and loses £3 otherwise on a fair die.','Mean net payoff?','−£1|£1|£0|−£2','(9 − 15) ÷ 6 = −1.'],
 ['Conditional','A fair die shows an even number.','Chance it exceeds 3?','2/3|1/2|1/3|5/6','The equally likely possibilities are 2, 4 and 6.'],
 ['Counting','Four people sit uniformly at random in a row.','Probability that Ava and Ben are adjacent?','1/2|1/3|1/4|2/3','Treat them as a block with two orders. 2 × 3! / 4! = 1/2.'],
 ['Replacement','An urn has two blue balls and three green. Draw twice with replacement.','Chance of two blues?','4/25|1/10|2/5|6/25','Both independent draws have probability 2/5.'],
 ['Complement','Two independent machines each fail with probability 0.2.','Chance at least one works?','96%|64%|80%|40%','Only simultaneous failure prevents this. Subtract 0.04 from 1.'],
 ['Variance','X is equally likely to be 2 or 6.','Variance of X?','4|2|8|16','Both deviations from the mean of 4 have square 4.'],
 ['Linearity','Eight indicators each have a 25% chance of being on. Dependence is unknown.','Expected number on?','2|4|Cannot say|1','Add the eight probabilities. Independence is unnecessary.'],
 ['Conditional','Two independent fair dice sum to 7.','Probability the first die is 3?','1/6|1/12|1/3|1/36','Among six ordered pairs only (3,4) qualifies.'],
 ['Bayes','A fair coin selects a box. Box A contains only gold. Box B is half gold. A random draw is gold.','Chance it came from A?','2/3|1/2|3/4|1/3','The gold contributions are 0.5 and 0.25. Normalise 0.5 by 0.75.'],
 ['Optimisation','Choose a guaranteed £7 or a 40% chance of £20 and otherwise zero.','Expected gain from choosing the gamble instead?','£1|£8|£3|−£1','The gamble averages £8 versus £7 guaranteed.'],
 ['Sampling','Pick two different numbers uniformly from 1 to 5.','Chance both are odd?','3/10|9/25|2/5|1/5','There are three odd pairs among ten unordered pairs.']
 ])
 add('code',[
 ['Stack','Push A, push B, pop, push C, pop.','What remains on the stack?','A|B|C|Nothing','Pop removes the newest item, first B then C.'],
 ['Queue','Enqueue 2, 4, 6. Dequeue twice. Enqueue 8.','Which value leaves next?','6|8|4|2','A queue removes the oldest remaining item.'],
 ['Bounds','An array of length n uses zero-based indexing.','Which loop visits every element once?','0 ≤ i < n|0 < i < n|0 ≤ i ≤ n|1 ≤ i ≤ n','The last valid index is n − 1.'],
 ['Complexity','For every element of an n-item list, scan all n items once.','Tight runtime order?','Θ(n²)|Θ(n)|Θ(log n)|Θ(1)','There are n scans of n items.'],
 ['Testing','An offer applies to totals of at least 100 whole pounds.','Which pair best catches a mistaken strict greater-than condition?','99 and 100|98 and 99|101 and 102|0 and 200','The incorrect comparison differs at exactly 100. Include a below-threshold control.'],
 ['Sets','S = {1,2,3}. Insert 2, remove 1, insert 4.','Size of S?','3|2|4|5','Duplicate insertion has no effect. The final set is 2, 3, 4.'],
 ['Recursion','f(0)=1. For positive n, f(n)=2×f(n−1)+1.','What is f(3)?','15|7|8|16','The sequence is 1, 3, 7, 15.'],
 ['Graph search','Every edge in a connected graph costs one.','Which traversal finds minimum hop distances from one start?','Breadth-first search|Depth-first search without revisits|In-order tree traversal|Heap sort','Breadth-first search visits vertices by increasing hop count.'],
 ['Short circuit','AND evaluates left to right and stops at false. x may be zero.','Which expression safely checks whether 10/x exceeds 2 for nonzero x?','x ≠ 0 AND 10/x > 2|10/x > 2 AND x ≠ 0|x = 0 AND 10/x > 2|10/x > 2','The nonzero guard must run first.'],
 ['Data leakage','A model predicts late payments at invoice issue time.','Which input uses information unavailable at prediction time?','Actual settlement date|Invoice amount|Issue date|Agreed payment terms','Settlement occurs after issue. Including it leaks future information.'],
 ['Validation','A model will forecast future demand from a time series.','Which split most closely tests that deployment?','Train on earlier months and test on later months|Train and test on every row|Train only on future data to predict the past|Duplicate training data for testing','A chronological holdout mimics prediction of unseen future periods.'],
 ['Aggregation','A table contains amounts 10, NULL and 20. SQL AVG ignores NULL.','What does AVG(amount) return?','15|10|30|NULL','Only two non-null values contribute to the denominator.']
 ])
 for(const s of sets)if(s.id!=='mental')s.minutes=Math.ceil(s.minutes*s.questions.length/(s.questions.length-(s.id==='critical'?21:12)))
}

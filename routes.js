// Independent rehearsal plans. Durations are practice budgets in minutes.
const quiz=(name,min,draw)=>({name,min,draw})
const task=(name,min,prompt,rubric)=>({name,min,prompt,rubric:rubric.split('|')})
const video=(prompt,rubric)=>task('Video interview rehearsal',3,prompt,rubric)
const routes={
'Clifford Chance':[
 quiz('Immersive scenarios',5,{judgement:5}),
 quiz('Critical thinking',10,{critical:10}),
 video('A cross-border client wants a fast answer while two local teams disagree. Explain how you would help as a SPARK participant.','Describe your role and its limits|Clarify the exact disagreement|Agree a supervisor and a deadline'),
 task('Written exercise',6,'A venue is considering a three-year ticketing deal. Supplier A costs £14k a year with no early exit. B costs £18k a year with annual cancellation. The venue may close after year one. Send a short recommendation to the client.','Compare £42k with £54k over three years|Identify the downside of committing if the venue closes|Check notice terms and likelihood of closure'),
 task('Group exercise',4,'Finance prefers A. Operations prefers B. Draft your opening contribution, invite a quieter colleague in and suggest a way to decide.','Represent both views fairly|Invite evidence on closure scenarios|Propose a decision rule and next step'),
 task('Partner case and competency',5,'The venue now has guaranteed funding for three years. Defend or change your recommendation. Describe a time you changed your mind after hearing new evidence.','Revisit the closure assumption|Explain the remaining risks|Give a concrete action and result')],
'Linklaters':[
 quiz('Optional critical thinking screen',12,{critical:15}),
 task('First partner interview',6,'Describe an anonymised matter where your commercial advice changed the client’s approach. What did you personally own?','Preserve confidentiality|Explain an alternative and trade-off|Quantify or describe the outcome'),
 task('Second partner interview',6,'A prospective client wants a fixed fee before providing the deal perimeter. Outline your approach and how you would build the relationship.','Identify missing scope|Propose a staged quote and change control|Explain how to communicate uncertainty')],
'Slaughter and May':[
 task('Strategic review report',12,'A retailer has £200k to invest. Its shops generate £1.2m sales at 8% contribution and online generates £600k at 20%. A shop refit promises £50k extra annual contribution. A web rebuild promises £65k but depends on an untested supplier. Each costs £200k. Write a recommendation and challenge one forecast.','Calculate current contributions of £96k and £120k|Compare simple payback of 4 and about 3.1 years|Discuss supplier evidence and what could reverse the decision'),
 task('Partner discussion',6,'An article predicts falling high-street rents and rising digital advertising costs. Argue against your report, then defend or revise it.','Explain how each change affects the options|Distinguish predictions from current costs|Identify the threshold that would change your view'),
 task('Reflection and motivation',4,'Identify one weakness in your report and one in your discussion. Explain why a training contract involving this work appeals to you.','Give two specific improvements|Connect your motivation to the work|Use a relevant personal example')],
'Amazon':[
 quiz('Coding assessment warm-up',7,{code:6}),
 task('Coding exercise',10,'Given events [a,b,a,c,b], return the first ID to appear twice while reading left to right. Write code or pseudocode, tests and complexity.','Return a on the sample|Track previously seen IDs and handle no repeat|Explain expected linear time and linear space'),
 task('Work styles reflection',3,'Which do you prefer when scope changes, a written plan or a rapid prototype? Explain a real example and when you would adapt.','State a genuine preference|Give evidence from your own work|Explain a limitation of your preference'),
 quiz('Work simulation',6,{judgement:6}),
 task('Interview follow-up',5,'A customer reports duplicates after retries. Explain how you would investigate and communicate progress while the cause is unclear.','Separate observations from guesses|Suggest tracing request IDs and testing retries|Name an owner and customer update time')],
'Microsoft':[
 task('Clarify the problem',3,'A team asks for a search function that always returns the best result. What would you ask before building it?','Define relevance with an example|Ask about volume and latency|Clarify ties and empty results'),
 quiz('Technical reasoning',8,{code:8}),
 task('Implementation and testing',10,'Implement a function that returns the two largest distinct integers in one pass. Explain how it handles [5,5,2], all negatives and insufficient distinct values.','Track two distinct maxima|Return 5 and 2 on the sample|Cover negative numbers and fewer than two distinct values'),
 task('System design interview',6,'Extend your solution to a stream partitioned across machines. How would you combine results and test correctness?','Keep two local distinct maxima per partition|Merge and deduplicate the candidates|Test empty partitions and repeated maxima')],
'Atlassian':[
 quiz('Coding fundamentals',6,{code:6}),
 task('Code design',8,'Write a board model supporting add, move and list cards. Explain ordering when two users try to move the same card.','Give each card a stable ID|State how order is represented|Handle conflicting updates explicitly'),
 task('System design',7,'Design notifications for board edits. A large customer wants instant updates but users report too much email.','Separate event capture and delivery|Consider preferences and batching|Describe retry behaviour and duplicate handling'),
 task('Manager interview',4,'Tell a manager about a project that slipped. Explain what you changed in the next planning cycle.','Own a specific decision|Name the impact on others|Describe evidence that your change helped'),
 task('Values interview',4,'Describe a disagreement where making your work visible helped another team challenge it.','Describe the original disagreement|Show how you invited critique|Explain what changed')],
'Jane Street':[
 quiz('Phone interview warm-up',4,{mental:8,probability:3}),
 task('Probability discussion',5,'Roll a fair die. You may keep the result or replace it with a second roll at a cost of one point. Explain your optimal policy and expected score.','Value a reroll at 2.5|Reroll 1 and 2 only|Average 2.5, 2.5, 3, 4, 5 and 6 to get 23/6'),
 quiz('Final round problem solving',9,{probability:5,code:3}),
 task('Trading discussion',5,'Now the cost depends on the first roll. A reroll costs half the displayed number. How does the decision change?','Compare x with 3.5 minus x/2|Derive the boundary x < 7/3|Explain why the integer policy stays the same')],
'Citadel Securities':[
 quiz('Quantitative screen',8,{probability:6,mental:5}),
 task('Market-making interview',5,'A game pays the sum of two fair dice. Quote a hypothetical two-sided price around your estimate and explain the risk of trading against someone who has seen one die.','Use expected value 7|Place the bid below the offer|Explain how informed selection changes expected outcomes'),
 task('Statistics interview',5,'A signal succeeds in 56 of 100 trials. What would you need before relying on it?','Compare with a baseline|Discuss sampling noise and repeated experiments|Request a genuinely unseen period'),
 task('Decision interview',5,'Two analysts disagree about the signal after a regime change. How would you decide whether to keep testing it?','Define the suspected change|Compare performance before and after|Set a measurable stopping criterion')],
'Citadel':[
 quiz('Research screen',10,{probability:5,code:5}),
 task('Research interview',7,'A dataset uses revised economic figures in historical forecasts. Explain the risk and design a corrected evaluation.','Identify future information leakage|Use data vintages available on each date|Evaluate chronologically against a baseline'),
 task('Programming interview',8,'Write pseudocode for a rolling average of the last 50 observations. Discuss missing data.','Keep a bounded queue and running sum|Define warm-up and missing-value rules|Show constant update time'),
 task('Research defence',5,'Performance vanishes after accounting for costs. Present the result to a team that invested three months in the project.','Report net and gross performance|Test sensitivity to assumptions|Recommend a decision and a falsifiable next step')],
'UBS':[
 quiz('Culture scenarios',4,{judgement:4}),
 quiz('Reasoning assessments',12,{numerical:5,verbal:4,patterns:4}),
 video('Why this graduate programme? Describe a time you balanced customer service against a control requirement.','Connect motivation to the role|Explain the control and your action|Share a concrete outcome'),
 task('Final interview',6,'A client requests a performance chart excluding the worst quarter. How would you respond and when would you involve a colleague?','Clarify the intended use|Preserve a fair comparison and disclose the full period|Identify the reviewer and escalation point')],
'HSBC':[
 quiz('Workplace simulation',9,{judgement:5,numerical:4}),
 task('Written response',5,'A branch received 600 enquiries last month and resolved 480 on the first call. This month it received 750 and resolved 570. Brief the manager on what changed.','Compare 80% with 76%|Explain why higher volume and lower rate coexist|Recommend checking enquiry mix or staffing'),
 video('Explain those results to a colleague who thinks more resolved calls always means better service.','Acknowledge the absolute gain|Explain the denominator clearly|Ask a constructive follow-up'),
 task('Assessment centre',6,'A colleague proposes closing the phone line one hour earlier to reduce pressure. Lead a short discussion about alternatives.','Consider customers who rely on the service|Request hourly volume and wait data|Offer a measurable pilot')],
'Lloyds Banking Group':[
 quiz('Online reasoning',6,{numerical:5}),
 quiz('Data science concepts',5,{code:4,probability:2}),
 task('Statistical reasoning with Python',10,'A pilot converts 54 of 300 users and control converts 42 of 300. Sketch Python to compare independent conversion rates and state the assumptions.','Show 18% versus 14%|Use counts and sample sizes in a two-proportion test|Address independence and uncertainty before claiming uplift'),
 task('Job insight response',5,'A model improves average accuracy while performing worse for newer customers. Brief a nontechnical owner.','Give the segment-level concern|Ask about error costs and coverage|Define a rollout condition'),
 task('Assessment day',6,'A teammate favours speed over validation. Prepare a group contribution and an interview example of constructive challenge.','Recognise the deadline|Propose a bounded verification plan|Give evidence of working through disagreement')],
'Deloitte':[
 quiz('Behavioural scenarios',5,{judgement:5}),
 quiz('Cognitive assessment',9,{numerical:5,verbal:5}),
 task('Job simulation',6,'A client asks you to reduce a £500k operating budget by 8%. Suppliers offer £15k savings and travel changes £18k. Draft a concise update.','Calculate the £40k target|Explain the £7k shortfall|Give a next step with owner and timing'),
 task('Final discussion',5,'The client rejects travel changes. Present another approach and explain a time you built agreement with a sceptical stakeholder.','Recalculate the gap at £25k|Protect delivery quality|Give a specific example with results')],
'KPMG':[
 quiz('Behavioural assessment',5,{judgement:5}),
 quiz('Numerical and logical reasoning',10,{numerical:5,patterns:5}),
 ...['Why this programme?','When did you learn an unfamiliar process quickly?','How did you challenge an error respectfully?','Describe adapting to a new deadline.','When did you seek help?','How have you improved a team decision?'].map((p,i)=>task('Video response '+(i+1)+' / 6',2,p,'Answer the question directly|Support it with a concrete example|Connect the outcome to your development')),
 task('Launch Pad rehearsal',6,'Your group must prioritise three projects with capacity for two. One delivers £20k savings, another resolves overdue audit findings, the third improves onboarding. Open the discussion and recommend a pair.','Define criteria before ranking|Explore urgency and missing evidence|Invite challenge and agree actions')],
'EY-Parthenon':[
 quiz('Online scenarios and data',9,{judgement:4,numerical:5}),
 task('Written analysis',6,'A buyer expects £3m annual savings from combining two distribution operations, with £9m upfront costs. Write a diligence note on payback and risks.','Show simple payback of three years|Test a lower savings scenario|Ask for implementation evidence'),
 video('Explain why the apparent payback may be misleading to a non-finance director.','Explain ramp-up and one-off costs|Mention value over time|Keep the message concise'),
 task('Experience day',5,'The integration lead wants a fast merger and operations expects service disruption. Facilitate a decision.','Identify both priorities|Propose phased milestones|Define a service threshold'),
 task('Final interview',4,'Why transaction strategy and execution? Relate one project to the challenge of implementing a recommendation.','State an informed motivation|Explain your contribution|Connect it to execution risk')],
'Rolls-Royce':[
 quiz('Aptitude warm-up',7,{numerical:4,judgement:3}),
 task('Motivation interview',4,'Describe a mechanical design you improved after a test contradicted your prediction.','Explain the original model|Identify the unexpected result|Show the change and retest'),
 task('Prepared presentation',6,'Pitch a way to reduce energy losses in a demonstration gearbox to a mixed audience. Include one measurement and a trade-off.','Explain a possible loss mechanism|Compare input and output power|Discuss cost or maintainability'),
 quiz('Mechanical fundamentals',6,{mechanical:5}),
 task('Technical case',6,'A test rig draws 2 kW and delivers 1.6 kW. A redesign claims 90% efficiency at the same output. Estimate the input saving and explain how to verify it.','Calculate 80% initially|Compute 1.78 kW input and about 0.22 kW saving|Control load and compare repeat measurements')],
'Airbus':[
 task('Programme motivation',4,'Why work on aerospace projects across functions? Describe a design decision shaped by another discipline.','Explain a specific technical interest|Give an example of collaboration|Identify a skill to develop'),
 quiz('Flight mechanics warm-up',8,{aerospace:6}),
 task('Virtual centre scenario',6,'A model wing is 10% smaller in area. The simulation team wants unchanged lift at constant density and speed. Explain the implication and lead a discussion about what to test.','Use proportionality to area and lift coefficient|Explain that the coefficient must rise by about 11.1%|Ask for independent validation and model limits')],
'Shell':[
 quiz('Job tryout scenarios',6,{judgement:4,numerical:2}),
 video('Describe a time you spotted an inconsistent laboratory reading. How did you raise it?','Explain why the value seemed unlikely|Separate observation from interpretation|Explain verification and communication'),
 quiz('Process fundamentals',6,{chemical:5}),
 task('Virtual case study',7,'A fictional process receives 500 kg/h at 8% solids and removes only water. Estimate the product rate at 20% solids. A colleague reports 250 kg/h. Discuss the discrepancy.','Conserve 40 kg/h of solids|Find 200 kg/h product and 300 kg/h water removed|Check measurement basis and accumulation'),
 task('Follow-up interview',4,'How would you communicate a delay caused by that discrepancy to a project lead?','Explain potential impact|Assign a verification owner|Agree when to update the lead')],
'Arup':[
 quiz('Ability assessment',7,{numerical:4,patterns:3}),
 video('Describe a project where community needs changed a technical decision.','Identify the affected people|Explain a measurable design change|Reflect on feedback'),
 quiz('Civil fundamentals',6,{civil:5}),
 task('Competency-based centre',6,'A public square has 800 m² of paving. One proposal replaces 30% with planting. A local group worries about reduced accessible space. Present your recommendation and invite discussion.','Quantify 240 m² converted and 560 m² retained|Address accessibility alongside drainage|Ask for user input and layout evidence')],
'Siemens':[
 task('Initial interview',4,'Describe an electrical measurement project. Why would a rotational programme help you develop it further?','Name a measurement and instrument|Explain your own contribution|Link two learning goals to different teams'),
 quiz('Electrical fundamentals',8,{electrical:6}),
 task('Assessment centre case',7,'Two prototype displays operate 2,000 hours per year. One draws 50 W and the other 35 W. The lower-power option costs £18 more. At £0.30 per kWh, make a recommendation to the group.','Calculate 30 kWh saved per year|Find £9 annual savings and a two-year simple payback|Discuss lifetime, performance and uncertainty')]
}

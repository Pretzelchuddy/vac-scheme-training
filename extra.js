const additional = {
 firms:[["Deloitte","Consulting","UK early careers","The immersive online stage asks candidates to rank workplace responses and includes numerical and verbal reasoning. Some questions are timed.","https://www.deloitte.com/uk/en/careers/early-careers/early-careers-assessment.html",["judgement","numerical","verbal"]]],
 sets:[
 {id:"judgement",title:"Situational judgement",minutes:8,description:"Weigh competing priorities and choose a first response. These are suggested approaches to workplace scenarios.",questions:[
 ["Accuracy","Your manager wants a chart in ten minutes. Two extracts disagree by 8%. One includes cancelled orders. The brief simply says ‘sales’.","What do you do first?",["Send the larger figure with a footnote about cancellations.","Ask which definition the audience needs and show the impact of both while you wait.","Remove the chart and send the deck without mentioning it."],1,"The gap is material. Making the definition explicit lets your manager choose a defensible figure before the deadline."],
 ["Confidentiality","A client asks for a worked example. A previous project has the right structure but contains another client’s detailed pricing.","What is the best response?",["Send a screenshot with the company name covered.","Forward it after the recipient promises discretion.","Rebuild the example using fictional data and check sharing permission."],2,"A distinctive price schedule can identify a client even without a name. A fictional example teaches the method without disclosing the figures."],
 ["Prioritisation","You promised a colleague a draft by noon. A director asks for a separate analysis by 11:45. You cannot finish both, and the director does not know about the draft.","How should you respond?",["Explain the clash now, propose a smaller first deliverable and agree priorities with both.","Accept and quietly deliver the draft late.","Reject the new work because the first promise takes priority."],0,"Neither seniority nor arrival order establishes business impact. Make both deadlines visible while there is time to adjust."],
 ["Feedback","In a review, a senior colleague says your memo is hard to follow. The client meeting is tomorrow and you have an hour to revise.","What is the most useful next step?",["Add the full research appendix to support your reasoning.","Ask where the reader lost the thread, then lead with the recommendation and check the revision.","Correct spelling and send the same structure."],1,"Find the specific obstacle before rewriting. A short recommendation gives the reader a way into the supporting analysis."],
 ["Client service","A customer asks whether a delayed feature will ship on Monday. Engineering has only confirmed that testing starts then.","What should you say?",["Monday is likely, subject to final checks.","Wait until testing ends before acknowledging the message.","Explain what Monday marks and agree when you will update them after checking with engineering."],2,"A test date is evidence of a milestone. A promised update provides useful certainty without inventing a delivery date."],
 ["Ownership","You discover that a spreadsheet you sent internally yesterday double-counts one region. The lead presents it in 20 minutes.","What is your first action?",["Alert the lead immediately, identify affected figures and agree how to supply a corrected version.","Fix every sheet before mentioning the problem.","Replace the shared file silently to avoid confusion."],0,"Prevent use of the faulty figures first. A silent edit leaves downloaded or cached versions in circulation."],
 ["Collaboration","Two analysts disagree about the cause of a decline. Both have credible evidence from different periods. You chair a short planning meeting.","How do you move the discussion forward?",["Pick the more experienced analyst’s view.","Take a vote and record the majority opinion as the cause.","Align the periods and definitions, then assign a comparison that could distinguish the explanations."],2,"The evidence may describe different populations. A common basis for comparison makes the next discussion productive."],
 ["Scope","Halfway through a fixed-fee project a client requests another detailed report. You may clarify needs but only the project lead can change scope.","What should you do?",["Promise delivery if the team has spare time.","Clarify the purpose and deadline, then take options and effort estimates to the lead.","Decline immediately because the statement of work is signed."],1,"Clarifying the need may reveal a cheaper alternative. Keep the commitment with the person authorised to make it."]
 ]},
 {id:"patterns",title:"Inductive reasoning",description:"Infer the simplest repeating rule from shapes, positions and sequences.",minutes:6,questions:[
 ["Rotation","↑   ↗   →   ↘   ↓","Which arrow comes next?",["↙","←","↗","↘"],0,"Move clockwise by 45° each time. The step after down is down-left."],
 ["Two rules","○   ■■   ○○○   ■■■■","Continue the sequence.",["■■■■■","○○○○","○○○○○","□□□□□"],2,"The symbol alternates while the count increases by one. The fifth group has five open circles."],
 ["Position","●···   ·●··   ··●·   ···●   ··●·","The dot bounces at each edge. What comes next?",["···●","·●··","●···","··●·"],1,"After reaching position four it moves back one place per frame, through three to two."],
 ["Transformation","▲○□ → □○▲\n●△■ → ■△●","Apply the same rule to ○●▲.",["●▲○","▲○●","○▲●","▲●○"],3,"The outer symbols swap and the centre stays fixed."],
 ["Interleaving","3   20   6   18   12   16   ?","Find the next value.",["14","24","18","32"],1,"Odd positions double from 3 to 6 to 12 to 24. The even positions count down by two."],
 ["Matrix","○  △  □\n△  □  ○\n□  ○  ?","Which shape completes the last row?",["○","□","△","●"],2,"Each new row shifts the symbols one place left. Each column also contains one of each shape."],
 ["Growing gaps","2   5   10   17   26","Continue the number pattern.",["37","35","38","36"],0,"The increases are 3, 5, 7 and 9. Adding 11 gives 37."],
 ["Overlay","●○● + ○●● → ●●○\n○●○ + ●●○ → ●○○","Apply the same position-by-position rule to ●●○ + ○●●.",["●●●","○●○","○○○","●○●"],3,"Different symbols give a filled circle and matching symbols cancel to an open one. Only the middle symbols match."]
 ]},
 {id:"mental",title:"Mental maths",description:"Work through short calculations without a calculator. A new mix of values is drawn each session.",minutes:4,questions:[]}
 ]}
function mental(){
 const pick=n=>1+Math.floor(Math.random()*n)
 return Array.from({length:24},(_,i)=>{
 const a=pick(16)+10,b=pick(9)+3,c=pick(8)*5,d=20*(pick(20)+1)
 const [prompt,key,why]=[
 [a+' × '+b,a*b,'Split '+a+' into 10 and '+(a-10)+'. Add '+10*b+' and '+(a-10)*b+'.'],
 [c+'% of '+d,c*d/100,'One twentieth is '+d/20+'. Multiply by '+c/5+' to get '+c+'%.'],
 [(a*b)+' ÷ '+b,a,'Check by multiplication. '+a+' × '+b+' = '+a*b+'.'],
 [d+' − '+a+' + '+b,d-a+b,'Subtract '+a+' to get '+(d-a)+', then add '+b+'.'],
 [a+'²',a*a,'Multiply '+a+' by itself.'],
 [d+' + '+a+' × '+b,d+a*b,'Multiply first to get '+a*b+', then add '+d+'.'],
 [d+' ÷ 4 + '+a,d/4+a,'A quarter of '+d+' is '+d/4+'. Now add '+a+'.'],
 [a+' × '+b+' − '+c,a*b-c,'Subtract '+c+' from '+a*b+'.']
 ][i%8]
 const k=pick(4)-1
 return ['Arithmetic','',prompt,[0,1,2,3].map(j=>String(key+(j-k)*(1+i%3))),k,why]
 })
}

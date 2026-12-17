const disciplines={
 mechanical:['Mechanical','Forces, gears and energy'],
 aerospace:['Aerospace','Flight mechanics and performance'],
 chemical:['Chemical','Material balances and process data'],
 civil:['Civil','Structures, quantities and surveying'],
 electrical:['Electrical','DC circuits and energy'],
 code:['Software','Algorithms, testing and data structures']
}
const engineering={
firms:[
 ['Rolls-Royce','Engineering','Graduate programme · Mechanical focus','The guide describes a virtual centre with an interview, prepared presentation and technical case exercise.','https://careers.rolls-royce.com/~/media/Files/R/rolls-royce-careers-v3/Rolls-Royce%20-%20Assessment%20Guide%20-%20Apr%202026.pdf#page=4',['mechanical','numerical']],
 ['Airbus','Engineering','Global Graduate Programme · Aerospace focus','Selected applicants attend a virtual assessment centre covering motivation and potential. Activities vary by vacancy.','https://www.airbus.com/en/careers/students-and-graduates/graduates/aggp',['aerospace','judgement']],
 ['Shell','Engineering','Graduate programme · Chemical focus','A virtual job tryout and on-demand interview precede a virtual case study and interview.','https://www.shell.com/careers/about-careers-at-shell/early-careers/shell-graduate-programme/details-on-the-graduate-programme-and-how-to-apply.html',['chemical','judgement','numerical']],
 ['Arup','Engineering','UK graduates · Civil focus','The UK early careers FAQ lists ability assessments, a video interview and a competency-based online assessment centre. Check the current intake.','https://careers.arup.com/earlycareers/custom/ARUP_03/resources/files/earlycareersfaqs2025.pdf#page=1',['civil','numerical','judgement']],
 ['Siemens','Engineering','Siemens Graduate Programme · Electrical focus','The programme describes an initial interview and a final assessment centre. Local selection steps may vary.','https://www.siemens.com/en-gb/company/jobs/growth-careers/siemens-graduate-program/',['electrical','judgement']]
],
sources:[['NASA Glenn · Lift','https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/lift-equation-2/'],['OpenStax · Electric power','https://openstax.org/books/physics/pages/19-4-electric-power'],['Engineering Statics · Distributed loads','https://engineeringstatics.org/distributed-loads.html'],['LearnChemE · Recycle and purge balances','https://learncheme.com/quiz-yourself/interactive-self-study-modules/purge-stream-in-a-system-with-recycle/purge-stream-in-a-system-with-recycle-screencasts/']],
sets:[]}
// Multipliers create alternatives with the same units. Input values describe idealised exercises.
const spec={
 mechanical:[
 ['Torque','A perpendicular 60 N force acts 0.25 m from a pivot.','Moment magnitude?',15,'N·m','Force times perpendicular distance gives 60 × 0.25.'],
 ['Gears','A 20-tooth gear at 900 rpm drives a 60-tooth gear.','Output speed magnitude?',300,'rpm','Multiply 900 by the tooth ratio 20/60.'],
 ['Work','A steady 80 N pull moves a trolley 5 m in the same direction.','Work by the pull?',400,'J','Multiply force by displacement.'],
 ['Power','A motor does 3,600 J of work in 12 seconds.','Average power?',300,'W','Divide work by elapsed seconds.'],
 ['Efficiency','A motor takes 500 W and delivers 420 W.','Efficiency as a percentage?',84,'%','Divide 420 by 500 and multiply by 100.'],
 ['Spring','A linear spring of stiffness 600 N/m stretches 0.04 m.','Restoring force magnitude?',24,'N','Use F = kx.'],
 ['Motion','A 7 kg cart experiences 21 N net force.','Acceleration?',3,'m/s²','Divide net force by mass.'],
 ['Energy','A 4 kg mass travels at 6 m/s.','Kinetic energy?',72,'J','Half the mass times speed squared gives 2 × 36.'],
 ['Stress','An axial force of 900 N acts uniformly on 30 mm².','Normal stress?',30,'MPa','900/30 gives N/mm², equivalent to MPa.'],
 ['Strain','A 400 mm specimen extends by 2 mm.','Engineering strain in percent?',0.5,'%','The change divided by original length is 0.005.'],
 ['Rotation','A wheel makes 720 rotations per minute.','Frequency?',12,'Hz','Divide rpm by 60.'],
 ['Balance','A 120 N force acts 0.4 m left of a pivot. Both forces act downwards.','Balancing force 0.8 m to the right?',60,'N','Balance moments. Divide 120 × 0.4 by 0.8.']
 ],
 aerospace:[
 ['Lift','Use L = ½ρV²SCₗ. Density is 1 kg/m³, speed 40 m/s, area 10 m² and Cₗ = 0.5.','Lift?',4000,'N','Multiply 0.5 × 1 × 1600 × 10 × 0.5.'],
 ['Drag','Drag is 150 N at 20 m/s. Density, area and drag coefficient stay fixed.','Drag at 40 m/s?',600,'N','Doubling speed quadruples drag under these assumptions.'],
 ['Mach','True airspeed is 240 m/s. Local speed of sound is 320 m/s.','Mach number?',0.75,'','Divide airspeed by local sound speed.'],
 ['Glide','In still air the horizontal distance to height lost is 15 to 1.','Horizontal distance for 200 m lost?',3000,'m','Multiply the height loss by 15.'],
 ['Wing loading','Weight is 36,000 N and wing area is 24 m².','Weight per unit area?',1500,'N/m²','Divide weight by area.'],
 ['Dynamic pressure','Use q = ½ρV² with ρ = 1.2 kg/m³ and V = 50 m/s.','Dynamic pressure?',1500,'Pa','0.6 × 2500 gives the pressure.'],
 ['Ground speed','A model flies at 90 km/h through air with a direct 18 km/h headwind.','Ground speed?',72,'km/h','Subtract the opposing wind speed.'],
 ['Climb','Altitude increases by 900 m in 3 minutes.','Average vertical speed?',5,'m/s','Divide 900 by 180 seconds.'],
 ['Aspect ratio','A rectangular wing has span 12 m and area 18 m².','Aspect ratio, defined as span squared over area?',8,'','144 divided by 18.'],
 ['Level flight','A simplified aircraft in straight steady level flight has weight 14 kN. Thrust is horizontal.','Required lift?',14,'kN','Zero vertical acceleration requires lift equal to weight.'],
 ['Thrust','A model of mass 8 kg has 70 N forward thrust and 30 N drag.','Horizontal acceleration?',5,'m/s²','Net force is 40 N. Divide by 8 kg.'],
 ['Lift to drag','At one test point lift is 9,600 N and drag is 800 N.','Lift-to-drag ratio?',12,'','Divide lift by drag.']
 ],
 chemical:[
 ['Mass balance','At steady state 180 kg/h enters. Two streams leave. One carries 65 kg/h.','Second outlet flow?',115,'kg/h','No accumulation means 180 minus 65 leaves the other way.'],
 ['Mixing','Combine 60 kg of 10% solution and 40 kg of 25% solution by mass.','Solute mass fraction in percent?',16,'%','6 kg plus 10 kg in 100 kg total.'],
 ['Evaporation','A 120 kg solution contains 15% nonvolatile solids by mass. Only water evaporates until solids reach 30%.','Final mass?',60,'kg','18 kg of solids remains. Divide by 0.30.'],
 ['Residence time','A steady tank contains 9 m³ with flow 3 m³/h.','Nominal residence time?',3,'h','Volume divided by volumetric flow.'],
 ['Moles','A sample weighs 220 g. Its molar mass is 44 g/mol.','Amount of substance?',5,'mol','Divide mass by molar mass.'],
 ['Conversion','Of 80 mol entering, 20 mol of the same reactant remain.','Percent conversion?',75,'%','60 of 80 moles reacted.'],
 ['Yield','Theoretical output 250 g. Actual output 210 g.','Percentage yield?',84,'%','Divide 210 by 250 and convert to percent.'],
 ['Heating','Heat 3 kg by 10 K at constant specific heat 4 kJ/(kg·K). No phase change.','Heat absorbed?',120,'kJ','Use mass × specific heat × temperature change.'],
 ['Dilution','A 2 L sample contains 3 mol/L. Dilute to 6 L without losing solute.','Final concentration?',1,'mol/L','Six moles in six litres.'],
 ['Density','A liquid has density 800 kg/m³ and flows at 0.5 m³/min.','Mass flow?',400,'kg/min','Multiply density by volume per minute.'],
 ['Recycle','A mixer combines 90 kg/h fresh feed with 45 kg/h recycle.','Total feed after mixing?',135,'kg/h','Add both incoming mass rates.'],
 ['Accumulation','A tank starts at 20 kg. Inflow is 12 kg/min and outflow is 8 kg/min.','Mass after 5 minutes?',40,'kg','Add five minutes of net inflow at 4 kg/min.']
 ],
 civil:[
 ['Distributed load','A constant load of 6 kN/m spans 8 m.','Total applied force?',48,'kN','Multiply intensity by length.'],
 ['Reactions','A simply supported weightless beam carries a central 36 kN point load.','Vertical reaction at either end?',18,'kN','Symmetry gives half the load to each support.'],
 ['Volume','A rectangular slab measures 12 m by 5 m by 0.2 m.','Volume before allowances?',12,'m³','Multiply footprint area by thickness.'],
 ['Gradient','A route rises 3 m over 150 m horizontally.','Percent gradient?',2,'%','Divide rise by horizontal run and multiply by 100.'],
 ['Scale','A line is 85 mm on a 1:200 plan.','Real length in metres?',17,'m','85 × 200 mm equals 17,000 mm.'],
 ['Pressure','A 360 kN force acts uniformly across 6 m².','Mean pressure?',60,'kPa','One kN/m² equals one kPa.'],
 ['Surveying','An instrument line is at elevation 104.8 m. A vertical staff reads 1.6 m below the line.','Ground elevation?',103.2,'m','Subtract the staff reading from the instrument elevation.'],
 ['Earthworks','A trench is 40 m long with constant cross-sectional area 1.8 m².','Excavated volume before bulking?',72,'m³','Multiply area by length.'],
 ['Runoff','10 mm rain falls on a 500 m² roof. Assume full collection.','Collected volume?',5,'m³','Convert 10 mm to 0.01 m and multiply by area.'],
 ['Moments','A single 12 kN load is 2 m from the left end of a 6 m simply supported weightless beam.','Right support reaction?',4,'kN','Take moments about the left support. 12 × 2 divided by 6.'],
 ['Quantities','A paving scheme covers 80 m². Add 5% for waste.','Total allowance including paving?',84,'m²','Multiply 80 by 1.05.'],
 ['Survey geometry','A rectangular plot has sides 30 m and 40 m.','Diagonal length?',50,'m','Use the square root of 30² + 40².']
 ],
 electrical:[
 ['Ohm’s law','An ideal 12 V source is across 4 Ω.','Current?',3,'A','Divide voltage by resistance.'],
 ['Series','Three resistors of 2, 3 and 7 Ω are in series.','Equivalent resistance?',12,'Ω','Series resistances add.'],
 ['Parallel','Two 12 Ω resistors are in parallel.','Equivalent resistance?',6,'Ω','Identical resistors in parallel halve the resistance.'],
 ['Power','A DC load draws 2.5 A at 24 V.','Power?',60,'W','Multiply current by voltage.'],
 ['Energy','A 250 W load runs for 8 hours.','Energy used?',2,'kWh','0.25 kW times 8 hours.'],
 ['Charge','A steady current of 3 A flows for 40 s.','Charge transferred?',120,'C','Current is charge per second.'],
 ['Divider','An unloaded divider has 2 kΩ above 4 kΩ across 12 V.','Voltage across 4 kΩ?',8,'V','Multiply 12 V by 4/6.'],
 ['Frequency','A periodic signal repeats every 0.02 s.','Frequency?',50,'Hz','Take the reciprocal of period.'],
 ['Junction','Currents of 2 A and 5 A enter a node. One branch carries 3 A out.','Current leaving by the only other branch?',4,'A','Total outgoing current equals the 7 A incoming.'],
 ['Transformer','An ideal AC transformer has 200 primary turns and 50 secondary turns. Primary voltage is 20 V RMS.','Secondary RMS voltage?',5,'V','Multiply voltage by secondary turns divided by primary turns.'],
 ['Dissipation','A 5 Ω resistor carries 3 A DC.','Power dissipated?',45,'W','Use current squared times resistance.'],
 ['Capacitance','A 10 μF capacitor holds a potential difference of 6 V.','Stored charge?',60,'μC','Use Q = CV. Microfarads times volts give microcoulombs.']
 ]}
for(const [id,rows] of Object.entries(spec)){
 const [name,topic]=disciplines[id]
 engineering.sets.push({id,title:name+' engineering',description:topic+'. Use a calculator. These are simplified academic problems, independent of any employer test.',minutes:15,questions:rows.map(([l,c,q,v,u,w],i)=>{
 const factors=u==='%'?[1,.5,.75,.9]:[1,.5,1.5,2]
 const opts=factors.map(n=>+(n*v).toFixed(4)+(u?' '+u:''))
 const k=(i*3+1)%4
 opts.splice(k,0,opts.shift())
 return [l,c,q,opts,k,w+' The result is '+opts[k]+'.']
 })})
}
const concepts={
 mechanical:[
 ['Mechanisms','A small input gear drives a larger output gear directly. Assume ideal external gears.','Which change occurs at the output?','Lower speed and higher torque|Higher speed and lower torque|Lower speed and lower torque|Unchanged speed and torque','The larger gear rotates more slowly. With power conserved, torque increases.'],
 ['Free-body reasoning','A crate moves at constant velocity along a level floor against friction.','What is true of the net horizontal force?','It is zero|It points forward|It equals the weight|It grows with distance','Constant velocity means zero acceleration. The applied force balances friction.'],
 ['Experimental design','A team compares two bearings. The second test ran hotter and under greater load.','What would most directly isolate bearing type?','Repeat with matched loads, temperature and speed|Repeat each original test unchanged|Increase the second load again|Compare bearing prices','Control the competing explanations before attributing the result to the bearing.'],
 ['Scaling','Two rods have the same material and length. One has twice the cross-sectional area. Both carry the same axial load within their linear elastic range.','How does elongation compare for the thicker rod?','Half as much|Twice as much|The same|Four times as much','Axial extension is FL/(AE). Doubling area halves elongation.']
 ],
 aerospace:[
 ['Test design','A wind tunnel test changes model shape and airspeed at once. Drag increases.','Which conclusion is justified?','The effect of shape alone is unresolved|The new shape must have higher drag coefficient|Airspeed had no effect|The two shapes have identical drag','Both speed and geometry can affect the force. Compare under matched conditions.'],
 ['Scaling','A scale model is half as large in every linear dimension as the original wing.','What fraction of its original planform area remains?','One quarter|One half|One eighth|Three quarters','Area scales with the square of the length ratio.'],
 ['Flight data','A model accelerates horizontally while vertical speed is constant. Only thrust and drag act horizontally.','Which statement is consistent with increasing forward speed?','Thrust exceeds drag|Thrust equals drag|Drag exceeds thrust|Lift must be zero','A positive net forward force is required. Vertical balance is a separate question.'],
 ['Sensitivity','At fixed speed, area and lift coefficient, air density falls by 10%.','What happens to lift in the simplified equation?','Falls by 10%|Falls by 19%|Rises by 10%|Remains constant','Lift is directly proportional to density when the other terms are fixed.']
 ],
 chemical:[
 ['Boundaries','A recycle pipe lies entirely within the plant boundary.','How does it enter the steady overall mass balance?','It cancels as an internal flow|It increases fresh feed|It leaves as waste|It creates extra mass','Only streams crossing the chosen boundary enter its net flow.'],
 ['Consistency','A steady nonreactive splitter receives 120 kg/h. The only two outlets report 70 and 60 kg/h.','Which conclusion is supported?','The stated balance is inconsistent|10 kg/h accumulates|Every instrument is correct|Exactly one outlet is blocked','The outlets total 130 kg/h. Check assumptions, readings and any omitted flow before assigning a cause.'],
 ['Separation','A solution loses only solvent through evaporation. No crystals form.','What happens to dissolved solute mass and concentration?','Mass stays fixed and concentration rises|Both fall|Both rise|Mass rises and concentration falls','The same solute mass is distributed through a smaller total solution mass.'],
 ['Units','A feed meter reports litres per minute while the balance uses kilograms per minute.','Which property is needed for conversion?','Density at feed conditions|Viscosity|Specific heat|Boiling point','Mass flow is volumetric flow times mass per volume.']
 ],
 civil:[
 ['Loading','A triangular distributed load increases linearly from zero on the left to a maximum on the right.','Where is the resultant measured from the left?','Two thirds of the span|One third of the span|At midspan|At the right end','The resultant acts through the triangular area’s centroid, closer to the high end.'],
 ['Scale','A drawing is reduced to half its original width and height when printed.','How does the area on paper change?','It becomes one quarter|It becomes one half|It doubles|It stays the same','Each of the two dimensions halves. The real site is unchanged.'],
 ['Site evidence','A survey reports a level shift. Both the benchmark and instrument changed between surveys.','What should the team establish before inferring movement?','A common reference and calibrated measurements|The cost of the second instrument|The number of people in the office|The order of the files','Changing the datum can produce an apparent displacement. Establish comparability first.'],
 ['Reaction forces','A point load moves toward the left support on a weightless simply supported beam. Its magnitude stays constant.','What happens to the vertical reactions?','Left increases and right decreases|Both increase|Both decrease|Both remain equal','The moment about the left support falls. The right reaction drops while the sum stays constant.']
 ],
 electrical:[
 ['Parallel paths','A second identical resistor is connected in parallel with the first across an ideal constant voltage source.','How does total source current change?','It doubles|It halves|It stays fixed|It falls to zero','Each branch has the original voltage and draws the original current.'],
 ['Signal comparison','Signal A has twice the period of signal B.','How do their frequencies compare?','A has half the frequency of B|A has twice the frequency of B|They are equal|A has four times the frequency of B','Frequency is the reciprocal of period.'],
 ['Power scaling','Voltage across a fixed ideal resistor is doubled.','How does dissipated power change?','It quadruples|It doubles|It halves|It is unchanged','Power at fixed resistance is V²/R.'],
 ['Measurement','Two energy readings cover different operating durations.','Which comparison best tests for a change in mean power?','Divide each energy by its own duration|Compare total energy alone|Multiply each energy by duration|Use the later reading alone','Average power is energy per unit time. Use comparable operating conditions too.']
 ]}
for(const s of engineering.sets)for(const [l,c,q,o,w] of concepts[s.id]){
 const choices=o.split('|'),k=(s.questions.length+2)%4
 choices.splice(k,0,choices.shift())
 s.questions.push([l,c,q,choices,k,w])
 s.minutes=18
}

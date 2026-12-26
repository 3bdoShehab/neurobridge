
"use strict";
const D = window.NB_DATA, FS = 160, WS = D.win_start, WL = D.win_len;
const $ = id => document.getElementById(id);
const COLORS = ["#4cc9f0","#fbbf24","#a78bfa","#f472b6","#34d399","#fb923c","#60a5fa","#e879f9"];
const BANDS = [["delta",1,4],["theta",4,8],["alpha",8,13],["beta",13,30],["gamma",30,45]];
const S = D.subject;

/* ============================================================ TEXT (EN / AR) */
const T = {
en:{
 brand_name:"NeuroBridge",brand_sub:"From Neural Signals to Digital Knowledge",brand_tag:"EEG · Machine Learning",
 h_eyebrow:"Student research project · EEG + machine learning",
 n_home:"Home",n_demo:"Live demo",n_data:"Your data",n_exp:"Experiments",n_how:"How it works",n_limits:"Limits & roadmap",n_ecog:"Fingers (ECoG)",n_lamp:"Lamp demo",n_hand:"Hand control",
 h_title:"NeuroBridge: From Neural Signals to Digital Knowledge",
 h_lead:`A research project on whether brain activity (EEG) can be recorded, processed and classified by machine learning. This site runs a real EEG pipeline in your browser on real recordings, and lets you bring your own data.`,
 cta_demo:"Watch the live demo",cta_lamp:"See the lamp demo",cta_data:"Try your own data",
 h_not:`<b>What NeuroBridge is not:</b> it does not read thoughts, extract memories, transfer knowledge or send anything between brains. The only thing classified here is <b>imagined left vs right fist</b> (motor imagery) from public data.`,
 h_status:"Project status",h_legend:"How to read the labels on this site",
 lg_real:`A public PhysioNet motor-imagery recording embedded in this page. Every number shown for it comes from that recording.`,
 lg_user:"A file you loaded in this browser tab. It never leaves your computer: there is no server.",
 lg_live:"A signal streamed from a device over USB serial. Experimental, not tested with real hardware yet.",
 lg_plan:"Planned or proposed work. Not built, not claimed.",
 flow:[["Person A","a participant wearing EEG","done"],["Neural signals","EEG recorded (public dataset)","done"],["Signal processing","filter, epochs, features","done"],["Machine learning","CSP + LDA classifier","done"],["Digital neural signature","a digital pattern of one mental task","limited"],["Future research","encoding, receiver side","future"]],
 st:[["Project concept","Completed"],["Eyes Open / Eyes Closed experiments","Completed (Exp 2-7)"],["Motor imagery experiments","Completed through Exp 13"],["Statistical analysis","Completed (Exp 14)"],["Prediction bias analysis","Completed (Exp 15)"],["Web prototype (this site)","Working: replay, own-data upload, in-browser training"],["CAT / DOG experiment (Exp 16)","Completed: no result above chance"],["Sleep experiment (Exp 17)","Completed (Sleep-EDF, 10 people)"],["Real EEG hardware","Planned"],["Real-time EEG processing on a device","Planned"],["Digital communication simulation","Future work"]],
 done:"Achieved",limited:"Limited",future:"Future",
 /* player */
 h_signal:"EEG signal (scrolling)",h_pred:"Prediction (with confidence)",h_acc:"Running accuracy vs known labels",h_feat:"Extracted features",
 play:"Pause",playb:"Play",restart:"Restart",speed:"Speed",p_t1:"T1: imagined LEFT fist",p_t2:"T2: imagined RIGHT fist",
 bands_note:"Band power of the 3 s analysis window per channel (log10 µV²), computed in JavaScript with a DFT.",
 csp_h:"CSP features (log-variance)",rest:"Rest",imag_t1:"Imagine: LEFT fist (T1)",imag_t2:"Imagine: RIGHT fist (T2)",
 wait:"Waiting for the first analysis window...",correct:"correct",wrong:"wrong",truth:"Known label",pred:"Predicted",done2:"Replay finished.",trial:"trial",
 acc_sub:(c,n)=>`${c} of ${n} test trials correct`,training_t:"training trial (not counted)",tr_note:"This trial was used to train the model, so it is not counted in the accuracy.",
 nolabel:"No labelled trials in this data: showing live band power only. No classifier is run.",
 real_b:"REAL RECORDING",user_b:"YOUR DATA",live_b:"LIVE DEVICE (experimental)",
 demoBanner:`<b>Classified:</b> motor imagery only: imagined LEFT fist (T1) vs RIGHT fist (T2). Nothing else.<br><b>Data:</b> real PhysioNet EEG, participant S${S}, run ${D.replay_run}; every number comes from that recording.<br><b>Model:</b> trained per participant on S${S}'s runs ${D.train_runs.join(" and ")}; the replayed run was never used for training. <b>Not thought reading</b>, not brain-to-brain transfer.`,
 stats:s=>`Honest context: on this participant the model scored ${(s.test_acc_python*100).toFixed(1)}% on ${s.test_trials} replayed trials. S${S} was picked for the best cross-validation on the training runs (${(s.cv_train*100).toFixed(0)}%), not by looking at run ${D.replay_run}. The same method averages ${(s.all30_mean*100).toFixed(1)}% on run ${D.replay_run} across all 30 participants (SD ${(s.all30_sd*100).toFixed(1)}%, range ${(s.all30_min*100).toFixed(0)}-${(s.all30_max*100).toFixed(0)}%), with only ${s.test_trials} test trials each; results are not stable across people. Confidence is the logistic of the LDA score and is overconfident with 30 training trials, so read it as a score, not a calibrated probability.`,
 chk:(m,n,d)=>`Self-check: the JavaScript pipeline reproduces the Python features and decisions on ${m} of ${n} trials (largest feature difference ${d.toExponential(1)}).`,
 /* data page */
 d_title:"Bring your own data",d_lead:`Load a recording, train a model on it here, and see an honest test accuracy. Everything runs in your browser; nothing is uploaded.`,
 d_in:"1. Data input",d_drop:"Drop one or more files here, or click to choose (.edf from PhysioNet, or .csv)",d_ex:`Load example: S${S} runs 4, 8, 12 (real)`,d_dl:"Download sample CSV",d_fs:"CSV sampling rate (Hz):",
 d_fmt:"<b>CSV format:</b> one row per sample, one column per channel, optional header with channel names (e.g. C3,Cz,C4). An optional column named <code>label</code> holds T0/T1/T2 (or 0/1/2) where a trial starts. <b>EDF:</b> PhysioNet motor-imagery files (runs 4, 8, 12 have T1/T2 annotations). Data is resampled to 160 Hz.",
 d_train:"2. Train and test (per participant)",d_band:"Band-pass filter",d_comp:"CSP filters",d_shr:"LDA shrinkage",
 d_pack:"Load example pack (10 participants, real)",d_mode:"Evaluation mode",m_within:"Within participant",m_cross:"Cross-participant (leave one participant out)",m_calib:"Calibration (new person)",d_target:"Participant (test / new person)",d_k:"Calibration trials",d_w:"Calibration trial weight",d_auto:"Choose band / CSP / shrinkage automatically, using cross-validation on training trials only",
 help_within:`Within participant: train and test on the same person. Two or more runs: the last run is the test set. One run: first 60% of trials train, last 40% test.`,
 help_cross:`Cross-participant: for each participant, train on all the others and test on that person (like Exp 13). Needs 3+ participants; the person tested is never in training.`,
 help_calib:`Calibration: pre-train on the other participants, then add the first K trials of the new person and test on their remaining trials. Three models are compared on the same test trials: other people only, new person only (K trials), and both.`,
 pk_loading:"Loading example pack...",pk_fail:"Could not load eeg_example_pack.js. Keep it in the same folder as index.html.",
 r_cross_h:"Cross-participant results (each row: model trained on all other participants)",r_part:"Participant",r_n:"Trials",r_ba:"Balanced acc.",r_p:"p vs chance",
 r_mean:"Mean balanced accuracy",r_pooled:"Pooled accuracy (all test trials)",r_abv:"Participants above / equal / below 50%",r_needcross:"Cross-participant mode needs at least 3 participants (set the Participant column in the file list).",
 r_chance:(n,k)=>`Chance: with ${n} test trials, you need at least ${k}% to beat guessing at p < 0.05.`,r_pbin:"p-value vs guessing",
 c_a:"A. Other people only (cross-participant, no calibration)",c_b:"B. New person only (first K trials)",c_c:"C. Other people + new person's K trials",c_none:"not possible (needs other participants or both classes in the K trials)",
 c_test:(n,k)=>`Same ${n} test trials for all three. The first ${k} trials of this person are used only for calibration.`,
 c_few:"This person has too few trials for that K. Lower K.",needTarget:"Pick a participant with labelled trials.",
 auto_msg:(b,c,s)=>`Auto-selected on training data only: band ${b}, ${c} CSP filters, shrinkage ${s}.`,
 r_mode:"Mode", n_msg:"Brain message",m_title:"Brain message demo (two choices, replayed recordings)",m_note:`<b>What this is:</b> how a two-choice BCI can carry a short message. Each bit is one real recorded left-or-right trial the model never saw; the model's output (0 = left, 1 = right) is the received bit. <b>Nothing is sent between people.</b> The recordings stand in for a sender; the bit error rate is real for these recordings. It does not show thought transfer.`,m_person:"Person",m_model:"Model",m_cross:"Trained on the other 10 people",m_own:"Trained on this person's own runs 4+8",m_what:"Message",m_rep:"Repetitions per bit",m_send:"Send message",m_stats:"How reliable is it? (this person, this model)",m_calt:"Own-data training vs other people's data",
m_caltxt:"For each person: accuracy of a model trained on <b>their own</b> first 30 trials (tested on their 15 later trials), and accuracy of a model trained on <b>the other people</b> (tested on all 45 of their trials). Real PhysioNet recordings, same CSP + LDA method, no tuning.",
mc_head:["Person","Own-trained (n=15)","Others-trained (n=45)"],mc_mean:"Mean of the 11 people",
mc_note:(oa,ca,o29)=>`Own-data training averaged ${oa}% and other-people training ${ca}%: with only 30 training trials, training on yourself was <b>not</b> better on average. S29 is one person (${o29}%), picked as the best of 30 using only training runs; it shows a good case, not what to expect. Chance is 50%.`,
l_not:"What this project does not show",notl:[`Thought transfer or reading thoughts: not achieved; a long-term goal of the field, not a result of this project.`,`Experiment 16 (CAT vs DOG, imagined animal sounds) found no result above chance with the public data we had (51% on 98 trials).`,`All recordings are from healthy volunteers in a lab, processed offline. No live EEG device was tested.`,`Only two choices (imagined left or right fist), 3 channels, about 60% across people. The message demo needs repetition and is slow.`,`Numbers from a single person (such as S29, 93%) do not describe other people.`],
m_ph:["YES","NO","HELP","OK"],m_wordopt:"Word: HI (5 bits per letter)",m_phopt:p=>"Phrase: "+p,
m_sent:"Sent (intended bits)",m_rx:"Received",m_bit:"Bit",m_trials:"Decoder outputs for the trials used",m_vote:"Vote",m_ok:"correct",m_bad:"wrong",m_ber:(e,n)=>`Bit errors: ${e} of ${n}`,
m_pool:(a,n)=>`Real accuracy of this model on this person's ${n} trials: <b>${a}%</b> (chance 50%).`,
m_res:(r,a)=>`<b>Resampling real trials</b> (2000 messages, not new recordings): with ${r} repetition${r>1?"s":""} per bit, a single bit arrives correctly ${a}% of the time.`,
m_sim:(r,a)=>`<b>Simulated</b> (formula, assumes trials are independent and equally accurate): majority vote of ${r} gives ${a}% per bit. This is arithmetic, not a measurement.`,
n_more:"More evidence",x_title:"More evidence: other datasets and methods",x_lead:"Extra experiments on public datasets, with chance levels and per-dataset numbers. Negative and small results are shown as they are.",x_body:"<div class=\"card\"><h2>Exp 18: does aligning people\u2019s signals help? (PhysioNet, 30 people)</h2><p>Euclidean Alignment (EA) rescales each person\u2019s signals so their average covariance matches, using only unlabelled trials. Leave-one-person-out, same CSP + LDA, no tuning.</p><table><tr><th>Method</th><th>Balanced accuracy (mean \u00b1 SD over 30 people)</th><th>People above 50%</th></tr><tr><td>No alignment</td><td>59.7% \u00b1 11.8%</td><td>26 / 30</td></tr><tr><td>With EA</td><td>60.8% \u00b1 12.8%</td><td>24 / 30</td></tr></table><p><b>Result:</b> EA gained +1.1 points, better for 20 people and worse for 10, Wilcoxon p = 0.056. That is <b>not</b> a clear gain. Adding 15 of the new person\u2019s own trials to the training set (a simple calibration) gave 60.5% without EA and 60.2% with EA, so no gain either.</p></div><div class=\"card\"><h2>Exp 19: two more public motor-imagery datasets (left vs right hand)</h2><p>From MOABB. Only channels C3, Cz, C4 were used, with the same 13-30 Hz band, 0.5-3.5 s window, CSP + LDA. Per-dataset numbers, not averaged.</p><table><tr><th>Dataset (people)</th><th>Other people (no alignment)</th><th>Other people (EA)</th><th>Same person, later sessions</th></tr><tr><td>BNCI2014_004 (9)</td><td>66.1% \u00b1 8.8% (9/9 above 50%)</td><td>67.5% \u00b1 9.4% (9/9)</td><td>69.6% \u00b1 10.6%</td></tr><tr><td>BNCI2014_001 (9)</td><td>57.4% \u00b1 7.2% (7/9)</td><td>64.0% \u00b1 8.3% (8/9; better for 8, worse for 0)</td><td>65.1% \u00b1 10.0%</td></tr><tr><td>PhysioNet (30)</td><td>59.7% \u00b1 11.8% (26/30)</td><td>60.8% \u00b1 12.8% (24/30)</td><td>not run (only 45 trials each)</td></tr></table><p><b>Result:</b> accuracy depends a lot on the dataset (57% to 66% across people, 65% to 70% for the same person on later days). EA helped clearly on one dataset (BNCI2014_001, +6.6 points), a little on another (+1.3), and not significantly on PhysioNet. The numbers are modest everywhere. Same-person testing on later sessions was only slightly higher than testing on other people.</p></div><div class=\"card\"><h2>Exp 20: does training on more people help? (PhysioNet)</h2><table><tr><th>People used for training</th><th>No alignment</th><th>With EA</th></tr><tr><td>1</td><td>52.5%</td><td>55.7%</td></tr><tr><td>3</td><td>55.6%</td><td>58.1%</td></tr><tr><td>5</td><td>56.9%</td><td>59.0%</td></tr><tr><td>10</td><td>58.6%</td><td>59.0%</td></tr><tr><td>20</td><td>59.5%</td><td>60.4%</td></tr><tr><td>29</td><td>59.7%</td><td>60.8%</td></tr></table><p><b>Result:</b> yes, but it levels off near 60%. Going from 10 to 29 people added about 1 point. More people of this kind of data will not by itself reach a high number. Each size uses 5 random subsets of people (fixed seed).</p></div><div class=\"card\"><h2>Exp 21: P300 (detecting the item a person is attending to)</h2><p>MOABB BNCI2014_009, 10 people, 16 channels, one flash = one epoch (1 in 6 flashes is a target). Shrinkage LDA, no tuning. AUC 0.5 and balanced accuracy 50% are chance.</p><table><tr><th>Test</th><th>AUC (mean \u00b1 SD)</th><th>Balanced accuracy</th></tr><tr><td>Same person, last session (trained on sessions 1-2)</td><td>0.928 \u00b1 0.046</td><td>81.7% \u00b1 6.4%</td></tr><tr><td>Other people (leave-one-person-out)</td><td>0.867 \u00b1 0.053</td><td>69.1% \u00b1 8.7%</td></tr></table><p><b>Result:</b> the P300 response is much easier to detect than left/right imagery. This is a single-flash detector. A real speller averages many flashes and picks a letter, which this page does not run or claim.</p></div><div class=\"card\"><h2>Exp 22: SSVEP (which flickering light is the person looking at?)</h2><p>MOABB Kalunga2016, 12 people, 8 channels, 2 s windows, lights at 13, 17 and 21 Hz. Method: CCA with sine/cosine references. It needs no training data, so there is nothing to tune. Chance = 33.3% (rest trials excluded).</p><table><tr><th>Result</th><th>Value</th></tr><tr><td>Mean accuracy \u00b1 SD over 12 people</td><td>74.8% \u00b1 17.5%</td></tr><tr><td>Range</td><td>41.7% to 95.8%</td></tr><tr><td>People above chance</td><td>12 / 12</td></tr><tr><td>Correct trials</td><td>546 / 720</td></tr></table><p><b>Result:</b> looking at a flickering light is far easier to decode than imagining a movement. It still varies a lot between people. Choosing among 3 lights is a choice the person makes with their eyes, not a thought being read.</p></div><div class=\"notice warn\">All numbers here are from real public recordings, offline, with fixed settings and no tuning on test data. Datasets: PhysioNet EEG Motor Movement/Imagery; MOABB (Jayaram and Barachant, 2018) datasets BNCI2014_001, BNCI2014_004, BNCI2014_009 and Kalunga2016. None of this reads thoughts. Pooled trial counts are not independent, so rely on the per-person spread.</div>",
n_db:"Recordings",db_title:"Recordings database",db_lead:"Save recordings and results in this browser, rename, delete, compare and replay them, and export or import them as files.",
 db_note:`<b>Where the data lives:</b> in your browser's IndexedDB on this device only. No server, nothing sent anywhere. Clearing browser data deletes it, so export a JSON backup. <b>Storing and replaying a recording is ordinary data handling:</b> it transmits nothing to another person, and no one can receive or understand a signal from a stored recording.`,
 db_rec:"Saved recordings",db_exp:"Export all (JSON)",db_imp:"Import JSON",db_logcsv:"Export experiment log (CSV)",db_clear:"Delete everything",db_confirm:"Delete all saved recordings and results from this browser?",
 db_name:"Name",db_src:"Source",db_dur:"Length",db_date:"Saved",db_replay:"Replay",db_use:"Use for training",db_del:"Delete",db_empty:"No saved recordings yet. On the Your data page, load data and press Save to database.",
 db_nores:"No saved results yet.",db_stor:"Browser storage used",db_recs:"recordings",db_ress:"results",db_results:"Saved training results",
 db_compare:"Compare selected recordings",db_pick2:"Tick at least two recordings.",db_chan:"Channel:",db_cmpnote:`Average band power over the whole recording (log10 µV², up to 40 windows of 3 s). People and sessions differ a lot, so compare patterns, not single numbers.`,
 db_save_runs:"Save loaded data to database",db_save_dev:"Save device capture",db_save_res:"Save this result",
 db_saved:k=>k+" recording(s) saved to this browser's database.",db_savedres:"Result saved.",db_nodev:"No device capture to save yet.",db_imported:k=>k+" recording(s) imported.",d_replay2:"Replay",
 l_vis:"Vision (not built, not claimed)",l_vistxt:`<p>The idea: record a signal, store it as digital data, send it, and have another person receive and understand it. The first half is ordinary engineering and works here (record, store, replay, export). <b>The second half does not exist in science today:</b> no method makes another person's brain understand a stored or transmitted EEG signal. NeuroBridge does not claim it; it stays a long-term research question, to be studied carefully and with ethics approval, if ever.</p>`, d_btn:"Train model",d_res:"3. Result",d_log:"Experiment log",d_logwarn:"Careful: if you try many settings and keep the one with the best test accuracy, that number is optimistic. It is tuned on the test set. Report the spread, not the best row.",
 d_dev:"Live EEG device (experimental)",d_devtxt:`Streams numbers from a device over <b>USB serial</b> (Chrome or Edge, needs HTTPS or localhost). The device prints one line per sample: comma-separated numbers, one per channel. <b>Not tested with real hardware.</b> Single-channel devices give a live signal and band power, not motor-imagery classification.`,
 d_devfs:"Device sampling rate (Hz)",d_devbaud:"Baud rate",d_devbtn:"Connect device",d_replay:"4. Replay with your model",
 loaded:"loaded",ch:"channels",trials:"labelled trials",nodata:"Load data first.",needTrials:"Need at least 8 labelled T1/T2 trials with both classes, and at least 2 of the selected channels.",
 useCh:"Channels to use (for motor imagery pick C3, Cz, C4):",
 r_train:"Training trials",r_test:"Test trials",r_cv:"Cross-validation on training trials",r_acc:"Test accuracy",r_base:"Baseline (always the training majority class)",r_conf:"Confusion matrix (rows = known, columns = predicted)",
 r_ctx:`Context: on the embedded S${S} example with default settings, test accuracy is ${(D.stats.test_acc_python*100).toFixed(1)}% on run ${D.replay_run}, but the same method averages ${(D.stats.all30_mean*100).toFixed(1)}% across 30 participants. Small test sets are noisy: with 15 trials one trial is 6.7 points.`,
 r_noise:n=>`With only ${n} test trials, one trial changes the accuracy by ${(100/n).toFixed(1)} points. Treat this as a rough estimate.`,
 dev_unsup:"Web Serial is not available in this browser. Use Chrome or Edge on a computer.",dev_conn:"connected, streaming",dev_err:"device error: ",
 /* experiments */
 e_title:"Experiments and results",e_lead:`Numbers from the project's Python experiments. 2-7: eyes open vs closed; 13-15: motor imagery on 30 participants; 16-20: animal sounds, sleep stages, both feet, blinks, and moving vs imagining. All from PhysioNet and OpenNeuro public data. Every number comes from the experiment scripts, not from this page.`,
 e2:"Exp 2-3: alpha power, eyes open vs closed",e47:"Exp 4-7: eyes open vs closed, Random Forest accuracy",e13:"Motor imagery (Exp 13-15)",e14:"Exp 14: statistics",e15:"Exp 15: confusion matrix",
 e_note:"Eyes open vs closed is an easy, strong signal (alpha rhythm). Motor imagery from 3 channels is much harder: about 60% on 30 participants, with large differences between people. None of this is semantic thought decoding.",
 e16:"Experiment 16: CAT vs DOG (imagined animal sounds)",e16txt:`<p><b>Data:</b> OpenNeuro ds004517 (7 participants, BioSemi 64 channels, 2048 Hz), public. Each trial shows an image (one cat or one dog image), then 5 s of imagining the animal's sound. <b>Linkage verified:</b> all 7 event files have 14 cat/dog trials each (7 cat, 7 dog), and each image event is followed by its imagery event 2.1-2.6 s later, so every trial was matched to its label by sample index.</p><p><b>Method (fixed before looking at results, no tuning):</b> ear-reference, 256 Hz, window 0.5-5 s after the imagery cue, log band power (theta, alpha, beta, low gamma) on 64 channels, shrinkage LDA. Cross-participant = leave-one-participant-out; p-values from a binomial test and a label-permutation test.</p><p><b>Result: no evidence above chance.</b> Cross-participant 50/98 trials correct (balanced accuracy 51.0% &plusmn; 15.1%), binomial p = 0.46, permutation p = 0.48. Within-participant (7-fold CV, 14 trials each): 42.9% mean, at or below chance. A control window before the image (labels not knowable yet) gave 58.2% (p = 0.14), showing how far chance alone wanders with 98 trials.</p><p><b>What this means:</b> with this small public dataset, simple band-power features cannot tell imagined cat from dog sounds. That is a negative result, not a code failure, and it does not show the signals contain no information.</p>`,
e17:"Experiment 17: awake vs asleep and sleep stages",e17txt:`<p><b>Data:</b> PhysioNet Sleep-EDF Expanded (sleep-cassette), night 1 of the first 10 subjects (SC4001 to SC4091, chosen by a fixed rule, not by score), 2 EEG channels (Fpz-Cz, Pz-Oz), 100 Hz, 30-second epochs labelled by human scorers. Wake trimmed to 30 min before and after sleep; 9,913 epochs.</p><p><b>Method:</b> log band power (delta, theta, alpha, sigma, beta) on both channels, shrinkage LDA, leave-one-subject-out, so every person is tested by a model that never saw them. No tuning.</p><table><tr><th></th><th>Balanced accuracy (mean &plusmn; SD over 10 people)</th><th>Range</th><th>Chance</th><th>Wilcoxon p</th></tr><tr><td>Awake vs asleep</td><td>94.7% &plusmn; 1.9%</td><td>90.6-96.7%</td><td>50%</td><td>0.001</td></tr><tr><td>5 stages (W, N1, N2, N3, REM)</td><td>76.6% &plusmn; 5.0%</td><td>68.7-83.2%</td><td>20%</td><td>0.001</td></tr></table><p>Guessing the most common class would give 81.8% for awake/asleep and 43.7% for 5 stages, so balanced accuracy is used. Recall per stage: W 74%, N1 59%, N2 72%, N3 86%, REM 81%.</p><p><b>Caveats:</b> healthy adults, one night each, scored by experts on the same recordings; 10 people only; wake trimmed. This tells sleep from wake in a lab recording; it does not read thoughts. Source: Kemp et al., Sleep-EDF Expanded, PhysioNet (Open Data Commons Attribution License).</p>`,
 e18:"Experiment 18: both feet vs both fists (imagined and executed)",e18txt:`<p><b>Data:</b> PhysioNet EEGMMIDB, run 5 (executed) and run 6 (imagined), 30 people, 160 Hz. T1 is both fists, T2 is both feet.</p><p><b>Method:</b> 0.5-3.5 s windows after the cue, seven feature and model setups over three channel sets (band power, CSP, FBCSP, Riemannian tangent space), subject-disjoint 5-fold cross-validation, so nobody in the test fold was in training. Chance 50%, no tuning.</p><p><b>Result:</b> imagining both feet vs both fists gave 64.4% balanced accuracy on 30 people (best setup: Riemannian, C3/Cz/C4), 20 of 30 people above chance, p = 0.0007. Executing the same movements gave 64.0% (band power, 7-channel leg area), 23 of 30 above chance, p = 0.0002. The median person scored 57.1% and 62.1%, and the spread between people is wide (lowest 37.5%).</p><p><b>What this means:</b> feet can be told from fists at about 64% in a person the model has never seen, well above chance but far from a reliable command. It is a two-class result, not leg control.</p>`,
 e19:"Experiment 19: blinks, and eyes open vs closed",e19txt:`<p><b>Data:</b> PhysioNet EEGMMIDB runs 1 (eyes open) and 2 (eyes closed), 30 people, frontal channels Fp1/Fp2/AF7/AF8 plus central and occipital ones. The dataset has no eye channel, so frontal EEG is used as the eye signal.</p><p><b>Blink rate:</b> a simple frontal peak detector (over 60 uV, 0.5-12 Hz, larger on frontal than on central channels) found 881 blinks: 21.0 per minute with eyes open against 7.9 with eyes closed, p = 0.00013, and 22 of 30 people blinked more with eyes open.</p><p><b>Eyes open vs closed:</b> 2-second windows with the recorded labels, subject-disjoint: 79.8% balanced accuracy (LDA) and 80.8% (Random Forest), 30 of 30 people above chance, chance 50%.</p><p><b>What this means:</b> the easy eye signals behave exactly as they should, which is a check that the pipeline is sound. It is not blink decoding: the blink vs no-blink test scored 95.8% only because the labels came from the same detector, so that number measures the detector.</p>`,
 e20:"Experiment 20: moving vs imagining (muscle-sensitive features)",e20txt:`<p><b>Data:</b> PhysioNet EEGMMIDB, 64 scalp channels at 160 Hz. These are not muscle recordings; power at 45-72 Hz over frontal, central and temporal electrodes is used only as a feature that muscle tension tends to raise.</p><p><b>Method:</b> executed against imagined movement, 900 trials per task, 30 people, subject-disjoint 5-fold cross-validation, chance 50%.</p><p><b>Result: no separation.</b> Left vs right fist: 48.2% to 51.0% across four setups, none above chance (p 0.23 to 0.87). Fists vs feet: the muscle-sensitive features gave 50.6% and 52.6%; only the ordinary band-power setup reached 58.6% (p = 0.002).</p><p><b>What this means:</b> a negative result, reported as it came out. With this data, real movement cannot be told from imagined movement on the scalp, and the muscle-sensitive features added nothing.</p>`,
 /* how */
 w_title:"How the pipeline works",w_play:"Try the filter on a real segment",w_playtxt:"Real C3 signal from the embedded recording (10 s). Gray: raw. Colored: after the chosen band-pass filter.",
 how:[["1. Record","EEG measures tiny voltage changes on the scalp. Here: 3 channels (C3, Cz, C4) over the motor cortex, 160 Hz, from a public dataset."],["2. Band-pass filter","Keep only the frequency band that changes during motor imagery (mu 8-13 Hz and beta 13-30 Hz) and remove slow drift and noise. In this page the filter runs sample by sample, like it would on a live stream."],["3. Epochs","Cut a window from 0.5 s to 3.5 s after each cue (481 samples). Each window is one trial."],["4. Features","Band power per channel (DFT) and CSP: spatial filters that make the variance differ as much as possible between imagined left and right. Take the log-variance."],["5. Classifier","LDA draws one straight line between the two classes in feature space. Positive score = T2, negative = T1."],["6. Honest evaluation","Test on trials the model never saw, report accuracy next to a baseline, and report the spread across people."]],
 /* limits */
 l_title:"Limits and roadmap",l_lim:"Scientific limitations",l_road:"Future research (not built)",l_hw:"Hardware (proposed, not purchased)",
 lim:["Only two classes are classified: imagined left vs right fist.","Accuracy about 60% across 30 participants, and between 27% and 100% per person on single runs.","Small data per person (about 45 trials), so results are noisy.","A model is tied to one device and setup. Moving to another EEG device means retraining.","Correlations (for example prediction bias vs accuracy) do not show causes.","Nothing here decodes words, thoughts or memories."],
 road:["Improve signal acquisition and use real EEG hardware.","More reliable neural-pattern classification.","Study more kinds of mental tasks (Exp 16 found nothing above chance with this small dataset).","Cross-participant generalization.","Digital encoding and decoding simulations.","Safe and scientifically valid receiver-side research. A brain-to-brain system is a long-term question, not something built."],
 l_hwtxt:`<p>Proposed: a consumer headset such as NeuroSky MindWave Mobile 2 (single channel, price to be verified, about 4,250 EGP quoted) with a computer for Python processing. An ESP32 and OLED screen are optional extras for showing results; an ESP32 cannot record EEG by itself.</p><p>A single-channel headset cannot reproduce the 3-channel motor-imagery experiments. <b>Safety:</b> never connect DIY circuits to a person while they are connected to mains-powered equipment.</p>`,
 foot:"NeuroBridge is a student research project (WE School for Applied Technology). Data: PhysioNet EEG Motor Movement/Imagery Dataset (public). Illustrative visuals on this site are decorative and not data."
},
ar:{
 brand_name:"NeuroBridge",brand_sub:"من الإشارات العصبية إلى المعرفة الرقمية",brand_tag:"EEG · تعلّم آلي",
 h_eyebrow:"مشروع بحثي طالبي · EEG وتعلّم آلي",
 n_home:"الرئيسية",n_demo:"العرض المباشر",n_data:"بياناتك",n_exp:"التجارب",n_how:"إزاي بيشتغل",n_limits:"الحدود والخطة",n_ecog:"الأصابع (ECoG)",n_lamp:"عرض اللمبة",n_hand:"تحكم بالإيد",
 h_title:"NeuroBridge: من الإشارات العصبية إلى المعرفة الرقمية",
 h_lead:`مشروع بحثي بيدرس هل ممكن نسجّل نشاط المخ (EEG) ونعالجه ونصنفه بالتعلم الآلي. الموقع بيشغّل خط معالجة EEG حقيقي في المتصفح على تسجيلات حقيقية، وتقدر تدخل بياناتك.`,
 cta_demo:"شوف العرض المباشر",cta_lamp:"اعرض اللمبة",cta_data:"جرّب بياناتك",
 h_not:`<b>NeuroBridge مش:</b> مابيقراش أفكار، ولا بيستخرج ذكريات، ولا بينقل معرفة، ولا بيبعت حاجة من مخ لمخ. الحاجة الوحيدة اللي بتتصنف هنا هي <b>تخيل القبضة الشمال مقابل اليمين</b> (تخيل الحركة) من بيانات عامة.`,
 h_status:"حالة المشروع",h_legend:"إزاي تقرا العلامات في الموقع",
 lg_real:`تسجيل من قاعدة PhysioNet لتخيل الحركة مدمج في الصفحة. كل رقم بيظهر له جاي من التسجيل ده.`,
 lg_user:"ملف انت حمّلته في تاب المتصفح. مبيخرجش من جهازك: مفيش سيرفر.",
 lg_live:"إشارة جاية من جهاز عن طريق USB serial. تجريبي ولسه ما اتجرّبش على هاردوير حقيقي.",
 lg_plan:"شغل مخطط أو مقترح. لسه مابُنيش ومش بندّعي إنه موجود.",
 flow:[["الشخص A","مشارك لابس EEG","done"],["الإشارات العصبية","EEG مسجل (بيانات عامة)","done"],["معالجة الإشارة","فلتر، قص، خصائص","done"],["التعلم الآلي","مصنف CSP + LDA","done"],["البصمة العصبية الرقمية","نمط رقمي لمهمة ذهنية واحدة","limited"],["بحث مستقبلي","ترميز، الطرف المستقبل","future"]],
 st:[["فكرة المشروع","مكتملة"],["تجارب العيون المفتوحة / المغلقة","مكتملة (تجارب 2-7)"],["تجارب تخيل الحركة","مكتملة حتى التجربة 13"],["التحليل الإحصائي","مكتمل (تجربة 14)"],["تحليل انحياز التوقع","مكتمل (تجربة 15)"],["النموذج الأولي (الموقع ده)","شغال: إعادة عرض، رفع بيانات، تدريب في المتصفح"],["تجربة CAT / DOG (تجربة 16)","مكتملة: مفيش نتيجة فوق الصدفة"],["تجربة النوم (تجربة 17)","مكتملة (Sleep-EDF، 10 أشخاص)"],["هاردوير EEG حقيقي","مخطط"],["معالجة EEG لحظية على جهاز","مخطط"],["محاكاة اتصال رقمي","عمل مستقبلي"]],
 done:"متحقق",limited:"محدود",future:"مستقبلي",
 h_signal:"إشارة EEG (بتتحرك)",h_pred:"التوقع (مع نسبة الثقة)",h_acc:"الدقة الجارية مقابل الإجابات المعروفة",h_feat:"الخصائص المستخرجة",
 play:"إيقاف مؤقت",playb:"تشغيل",restart:"من الأول",speed:"السرعة",p_t1:"T1: تخيل القبضة اليسرى",p_t2:"T2: تخيل القبضة اليمنى",
 bands_note:"قدرة نطاقات الترددات في نافذة التحليل (3 ثواني) لكل قناة (log10 µV²)، محسوبة في JavaScript بتحويل فورييه.",
 csp_h:"خصائص CSP (لوغاريتم التباين)",rest:"راحة",imag_t1:"تخيل: القبضة اليسرى (T1)",imag_t2:"تخيل: القبضة اليمنى (T2)",
 wait:"مستني أول نافذة تحليل...",correct:"صح",wrong:"غلط",truth:"الإجابة المعروفة",pred:"التوقع",done2:"انتهى العرض.",trial:"تجربة",
 acc_sub:(c,n)=>`${c} من ${n} تجارب اختبار صح`,training_t:"تجربة تدريب (مش محسوبة)",tr_note:"التجربة دي اتستخدمت في تدريب النموذج، فمش محسوبة في الدقة.",
 nolabel:"مفيش تجارب متعلّمة في البيانات دي: بنعرض قدرة النطاقات اللحظية بس. مفيش مصنف شغال.",
 real_b:"تسجيل حقيقي",user_b:"بياناتك",live_b:"جهاز مباشر (تجريبي)",
 demoBanner:`<b>اللي بيتصنف:</b> تخيل الحركة فقط: القبضة الشمال (T1) مقابل اليمين (T2). مفيش حاجة تانية.<br><b>البيانات:</b> EEG حقيقي من PhysioNet، المشارك S${S}، التشغيل ${D.replay_run}؛ كل رقم جاي من التسجيل ده.<br><b>النموذج:</b> متدرّب لكل مشارك على تشغيلات S${S} (${D.train_runs.join(" و")})؛ والتشغيل المعروض ماتدربش عليه. <b>ده مش قراءة أفكار</b> ومش نقل من مخ لمخ.`,
 stats:s=>`للأمانة: دقة النموذج على المشارك ده ${(s.test_acc_python*100).toFixed(1)}% على ${s.test_trials} تجربة معروضة. S${S} اتختار لأنه أعلى تحقق متقاطع على تشغيلات التدريب (${(s.cv_train*100).toFixed(0)}%)، مش من النظر للتشغيل ${D.replay_run}. بنفس الطريقة متوسط التشغيل ${D.replay_run} على الـ30 مشارك ${(s.all30_mean*100).toFixed(1)}% (انحراف ${(s.all30_sd*100).toFixed(1)}%، من ${(s.all30_min*100).toFixed(0)}% لـ${(s.all30_max*100).toFixed(0)}%) بـ${s.test_trials} تجربة اختبار بس لكل واحد؛ والنتايج مش ثابتة من شخص لشخص. نسبة الثقة دالة لوجستية على درجة LDA وبتطلع مبالغ فيها مع 30 تجربة تدريب، فاعتبرها درجة مش احتمال مضبوط.`,
 chk:(m,n,d)=>`فحص ذاتي: نسخة JavaScript بتطلع نفس خصائص وقرارات Python في ${m} من ${n} تجربة (أكبر فرق في الخصائص ${d.toExponential(1)}).`,
 d_title:"أدخل بياناتك",d_lead:`حمّل تسجيل، درّب نموذج عليه في الصفحة دي، وشوف دقة اختبار صادقة. كل حاجة بتشتغل في المتصفح ومفيش حاجة بتتبعت لأي مكان.`,
 d_in:"1. إدخال البيانات",d_drop:"اسحب ملف أو أكتر هنا، أو دوس للاختيار (.edf من PhysioNet أو .csv)",d_ex:`حمّل مثال: S${S} تشغيلات 4 و8 و12 (حقيقي)`,d_dl:"نزّل CSV نموذجي",d_fs:"تردد التسجيل لملف CSV (هرتز):",
 d_fmt:"<b>شكل CSV:</b> صف لكل عينة، عمود لكل قناة، وصف عناوين اختياري بأسماء القنوات (مثلا C3,Cz,C4). عمود اختياري اسمه <code>label</code> فيه T0/T1/T2 (أو 0/1/2) في مكان بداية كل تجربة. <b>EDF:</b> ملفات تخيل الحركة من PhysioNet (التشغيلات 4 و8 و12 فيها T1/T2). البيانات بتتحول لـ160 هرتز.",
 d_train:"2. تدريب واختبار (لكل مشارك)",d_band:"فلتر الترددات",d_comp:"فلاتر CSP",d_shr:"انكماش LDA",
 d_pack:"حمّل حزمة الأمثلة (10 مشاركين حقيقيين)",d_mode:"نوع التقييم",m_within:"داخل نفس المشارك",m_cross:"بين المشاركين (استبعاد مشارك واحد)",m_calib:"معايرة (شخص جديد)",d_target:"المشارك (الاختبار / الشخص الجديد)",d_k:"تجارب المعايرة",d_w:"وزن تجارب المعايرة",d_auto:"اختار الفلتر وCSP والانكماش تلقائيا باستخدام التحقق المتقاطع على تجارب التدريب فقط",
 help_within:`داخل نفس المشارك: تدريب واختبار على نفس الشخص. تشغيلين أو أكتر: آخر تشغيل هو الاختبار. تشغيل واحد: أول 60% تدريب وآخر 40% اختبار.`,
 help_cross:`بين المشاركين: لكل مشارك بندرّب على الباقيين وبنختبر عليه (زي تجربة 13). محتاج 3 مشاركين على الأقل، والشخص المختبَر عمره ما بيكون في التدريب.`,
 help_calib:`معايرة: تدريب مسبق على المشاركين التانيين، وبعدين نضيف أول K تجربة من الشخص الجديد ونختبر على الباقي. بنقارن 3 نماذج على نفس تجارب الاختبار: ناس تانيين بس، الشخص الجديد بس (K تجربة)، والاتنين.`,
 pk_loading:"بحمّل حزمة الأمثلة...",pk_fail:"ماقدرتش أحمّل eeg_example_pack.js. سيبه في نفس فولدر index.html.",
 r_cross_h:"نتائج بين المشاركين (كل صف: نموذج متدرب على كل المشاركين التانيين)",r_part:"المشارك",r_n:"التجارب",r_ba:"الدقة المتوازنة",r_p:"p مقابل الصدفة",
 r_mean:"متوسط الدقة المتوازنة",r_pooled:"الدقة المجمّعة (كل تجارب الاختبار)",r_abv:"مشاركين فوق / يساوي / تحت 50%",r_needcross:"وضع بين المشاركين محتاج 3 مشاركين على الأقل (غيّر عمود المشارك في قايمة الملفات).",
 r_chance:(n,k)=>`الصدفة: مع ${n} تجربة اختبار لازم ${k}% على الأقل علشان تتغلب على التخمين عند p < 0.05.`,r_pbin:"p مقابل التخمين",
 c_a:"أ. ناس تانيين بس (بين المشاركين، من غير معايرة)",c_b:"ب. الشخص الجديد بس (أول K تجربة)",c_c:"ج. ناس تانيين + K تجربة من الشخص الجديد",c_none:"مش ممكن (محتاج مشاركين تانيين أو الفئتين في تجارب K)",
 c_test:(n,k)=>`نفس ${n} تجربة اختبار للتلاتة. أول ${k} تجربة للشخص ده بتتستخدم للمعايرة بس.`,
 c_few:"الشخص ده تجاربه قليلة على الـK ده. قلّل K.",needTarget:"اختار مشارك عنده تجارب متعلّمة.",
 auto_msg:(b,c,s)=>`الاختيار التلقائي على بيانات التدريب بس: فلتر ${b}، ${c} فلاتر CSP، انكماش ${s}.`,
 r_mode:"النوع", n_msg:"رسالة بالمخ",m_title:"عرض رسالة بالمخ (خيارين، تسجيلات معاد عرضها)",m_note:`<b>ده إيه:</b> إزاي BCI باختيارين يقدر ينقل رسالة قصيرة. كل بت تجربة حقيقية مسجّلة شمال-أو-يمين النموذج ماشافهاش، ومخرج النموذج (0 = شمال، 1 = يمين) هو البت المستلم. <b>مفيش حاجة بتتبعت بين ناس.</b> التسجيلات بديلة عن المُرسل، ونسبة خطأ البتات حقيقية على التسجيلات دي. ده مش إثبات لنقل أفكار.`,m_person:"الشخص",m_model:"النموذج",m_cross:"متدرب على الـ10 الباقيين",m_own:"متدرب على تجارب الشخص نفسه (4+8)",m_what:"الرسالة",m_rep:"التكرار لكل بِت",m_send:"ابعت الرسالة",m_stats:"قد إيه ممكن نعتمد عليه؟ (الشخص ده، النموذج ده)",m_calt:"تدريب على بيانات الشخص مقابل بيانات ناس تانية",
m_caltxt:"لكل شخص: دقة نموذج متدرب على <b>أول 30 تجربة بتاعته</b> (واتختبر على 15 تجربة بعدهم)، ودقة نموذج متدرب على <b>الناس التانية</b> (واتختبر على كل الـ45 تجربة). تسجيلات PhysioNet حقيقية، نفس الطريقة CSP + LDA، من غير ضبط.",
mc_head:["الشخص","متدرب على نفسه (ن=15)","متدرب على الباقيين (ن=45)"],mc_mean:"متوسط الـ11 شخص",
mc_note:(oa,ca,o29)=>`التدريب على بيانات الشخص نفسه متوسطه ${oa}% وعلى الناس التانية ${ca}%: مع 30 تجربة تدريب بس، التدريب على نفسك <b>ماكانش</b> أحسن في المتوسط. S29 شخص واحد (${o29}%) اتختار كأحسن واحد من 30 بتجارب التدريب بس؛ بيوضح حالة كويسة مش المتوقع. الصدفة 50%.`,
l_not:"اللي المشروع ده مابيثبتوش",notl:[`نقل الأفكار أو قراءتها: مش محقق؛ هدف بعيد المدى للمجال كله، مش نتيجة للمشروع ده.`,`تجربة 16 (قطة ضد كلب، تخيل أصوات حيوانات) مطلعتش بنتيجة فوق الصدفة مع البيانات العامة اللي كانت معانا (51% على 98 تجربة).`,`كل التسجيلات من متطوعين أصحاء في معمل، ومعالجة أوفلاين. مفيش جهاز EEG حي اتجرب.`,`اختيارين بس (تخيل القبضة الشمال أو اليمين)، 3 قنوات، وحوالي 60% بين الناس. عرض الرسالة محتاج تكرار وبطيء.`,`أرقام من شخص واحد (زي S29، 93%) مابتوصفش الناس التانية.`],
m_ph:["نعم","لا","النجدة","تمام"],m_wordopt:"كلمة: HI (5 بِت للحرف)",m_phopt:p=>"عبارة: "+p,
m_sent:"اتبعت (البِتات المقصودة)",m_rx:"اتستلم",m_bit:"بِت",m_trials:"مخرجات النموذج للتجارب المستخدمة",m_vote:"التصويت",m_ok:"صح",m_bad:"غلط",m_ber:(e,n)=>`أخطاء البِت: ${e} من ${n}`,
m_pool:(a,n)=>`الدقة الحقيقية للنموذج ده على ${n} تجربة للشخص ده: <b>${a}%</b> (الصدفة 50%).`,
m_res:(r,a)=>`<b>إعادة سحب من تجارب حقيقية</b> (2000 رسالة، مش تسجيلات جديدة): مع ${r} تكرار لكل بِت، البِت بيوصل صح ${a}% من المرات.`,
m_sim:(r,a)=>`<b>محاكاة</b> (معادلة، بتفترض التجارب مستقلة ودقتها متساوية): تصويت الأغلبية على ${r} يدي ${a}% للبِت. ده حساب مش قياس.`,
n_more:"أدلة إضافية",x_title:"أدلة إضافية: بيانات وطرق تانية",x_lead:"تجارب إضافية على بيانات عامة، مع مستوى الصدفة وأرقام كل مجموعة لوحدها. النتايج السلبية والصغيرة بتتعرض زي ما هي.",x_body:"<div class=\"card\"><h2>تجربة 18: هل مواءمة إشارات الناس بتفيد؟ (PhysioNet، 30 شخص)</h2><p>Euclidean Alignment (EA) بتظبط إشارات كل شخص عشان متوسط التغاير يتساوى، من غير استخدام التسميات. اترك شخص برا، نفس CSP + LDA، من غير ضبط.</p><table><tr><th>الطريقة</th><th>الدقة المتوازنة (متوسط \u00b1 انحراف على 30 شخص)</th><th>أشخاص فوق 50%</th></tr><tr><td>من غير مواءمة</td><td>59.7% \u00b1 11.8%</td><td>26 / 30</td></tr><tr><td>مع EA</td><td>60.8% \u00b1 12.8%</td><td>24 / 30</td></tr></table><p><b>النتيجة:</b> EA زادت 1.1 نقطة، أحسن مع 20 شخص وأسوأ مع 10، Wilcoxon p = 0.056. ده <b>مش</b> مكسب واضح. وإضافة 15 تجربة من الشخص الجديد نفسه (معايرة بسيطة) طلعت 60.5% من غير EA و60.2% مع EA، يعني مفيش مكسب برضه.</p></div><div class=\"card\"><h2>تجربة 19: مجموعتين بيانات عامة تانيين لتخيل الحركة (يمين مقابل شمال)</h2><p>من MOABB. استخدمنا القنوات C3 وCz وC4 بس، ونفس النطاق 13-30 هرتز والنافذة 0.5-3.5 ثانية وCSP + LDA. أرقام كل مجموعة لوحدها من غير متوسط مشترك.</p><table><tr><th>المجموعة (عدد الأشخاص)</th><th>على ناس تانية (من غير مواءمة)</th><th>على ناس تانية (EA)</th><th>نفس الشخص، جلسات بعدين</th></tr><tr><td>BNCI2014_004 (9)</td><td>66.1% \u00b1 8.8% (9/9 فوق 50%)</td><td>67.5% \u00b1 9.4% (9/9)</td><td>69.6% \u00b1 10.6%</td></tr><tr><td>BNCI2014_001 (9)</td><td>57.4% \u00b1 7.2% (7/9)</td><td>64.0% \u00b1 8.3% (8/9، أحسن مع 8 وأسوأ مع 0)</td><td>65.1% \u00b1 10.0%</td></tr><tr><td>PhysioNet (30)</td><td>59.7% \u00b1 11.8% (26/30)</td><td>60.8% \u00b1 12.8% (24/30)</td><td>ماتعملتش (45 تجربة بس لكل واحد)</td></tr></table><p><b>النتيجة:</b> الدقة بتعتمد كتير على المجموعة (57% لـ66% على ناس تانية، و65% لـ70% لنفس الشخص في أيام بعدين). EA فادت بوضوح في مجموعة واحدة (BNCI2014_001، +6.6 نقطة)، وشوية في التانية (+1.3)، ومش بشكل مؤكد في PhysioNet. الأرقام متواضعة في كل حتة. اختبار نفس الشخص في جلسات بعدين كان أعلى بشوية بس من الاختبار على ناس تانية.</p></div><div class=\"card\"><h2>تجربة 20: هل التدريب على ناس أكتر بيفيد؟ (PhysioNet)</h2><table><tr><th>عدد الناس في التدريب</th><th>من غير مواءمة</th><th>مع EA</th></tr><tr><td>1</td><td>52.5%</td><td>55.7%</td></tr><tr><td>3</td><td>55.6%</td><td>58.1%</td></tr><tr><td>5</td><td>56.9%</td><td>59.0%</td></tr><tr><td>10</td><td>58.6%</td><td>59.0%</td></tr><tr><td>20</td><td>59.5%</td><td>60.4%</td></tr><tr><td>29</td><td>59.7%</td><td>60.8%</td></tr></table><p><b>النتيجة:</b> أيوه، بس بيثبت عند حوالي 60%. من 10 لـ29 شخص زادت نقطة تقريباً. ناس أكتر من نفس النوع من البيانات لوحدها مش هتوصل لرقم عالي. كل حجم بيستخدم 5 مجموعات عشوائية من الناس (seed ثابت).</p></div><div class=\"card\"><h2>تجربة 21: P300 (اكتشاف العنصر اللي الشخص بيركز عليه)</h2><p>MOABB BNCI2014_009، 10 أشخاص، 16 قناة، كل وميضة = فترة (وميضة من كل 6 هي الهدف). LDA، من غير ضبط. AUC = 0.5 والدقة المتوازنة 50% هما الصدفة.</p><table><tr><th>الاختبار</th><th>AUC (متوسط \u00b1 انحراف)</th><th>الدقة المتوازنة</th></tr><tr><td>نفس الشخص، آخر جلسة (تدريب على جلستين)</td><td>0.928 \u00b1 0.046</td><td>81.7% \u00b1 6.4%</td></tr><tr><td>ناس تانية (اترك شخص برا)</td><td>0.867 \u00b1 0.053</td><td>69.1% \u00b1 8.7%</td></tr></table><p><b>النتيجة:</b> استجابة P300 أسهل بكتير في الاكتشاف من تخيل يمين/شمال. ده كاشف وميضة واحدة. الـspeller الحقيقي بيجمع وميضات كتير ويختار حرف، وده الموقع مابيشغلوش ومابيدّعيه.</p></div><div class=\"card\"><h2>تجربة 22: SSVEP (الشخص بيبص على أنهي ضوء بيومض؟)</h2><p>MOABB Kalunga2016، 12 شخص، 8 قنوات، نوافذ 2 ثانية، أضواء 13 و17 و21 هرتز. الطريقة: CCA بمراجع جيب وجيب تمام. مش محتاجة بيانات تدريب، فمفيش حاجة تتضبط على الاختبار. الصدفة = 33.3% (من غير فترات الراحة).</p><table><tr><th>النتيجة</th><th>القيمة</th></tr><tr><td>متوسط الدقة \u00b1 الانحراف على 12 شخص</td><td>74.8% \u00b1 17.5%</td></tr><tr><td>المدى</td><td>41.7% لـ95.8%</td></tr><tr><td>أشخاص فوق الصدفة</td><td>12 / 12</td></tr><tr><td>تجارب صح</td><td>546 / 720</td></tr></table><p><b>النتيجة:</b> فك شفرة الضوء اللي بتبص عليه أسهل بكتير من تخيل حركة. لكن لسه بيختلف كتير بين الناس. الاختيار من 3 أضواء بيتعمل بالعين، مش فكرة بتتقري.</p></div><div class=\"notice warn\">كل الأرقام من تسجيلات عامة حقيقية، أوفلاين، بإعدادات ثابتة ومن غير ضبط على الاختبار. المصادر: PhysioNet EEG Motor Movement/Imagery؛ ومجموعات MOABB (Jayaram and Barachant, 2018): BNCI2014_001 وBNCI2014_004 وBNCI2014_009 وKalunga2016. ولا حاجة منها بتقرا أفكار. أعداد التجارب المجمّعة مش مستقلة، فاعتمد على التباين بين الأشخاص.</div>",
n_db:"التسجيلات",db_title:"قاعدة بيانات التسجيلات",db_lead:"احفظ التسجيلات والنتايج في المتصفح، غيّر أسماءها، امسحها، قارنها، أعد عرضها، وصدّرها أو استوردها كملفات.",
 db_note:`<b>البيانات فين:</b> في IndexedDB في المتصفح على الجهاز ده بس. مفيش سيرفر ومفيش حاجة بتتبعت. مسح بيانات المتصفح بيمسحها، فاعمل نسخة JSON. <b>تخزين التسجيل وإعادة عرضه تعامل عادي مع بيانات:</b> مابيبعتش حاجة لشخص تاني، وماحدش يقدر يستقبل أو يفهم إشارة من تسجيل مخزن.`,
 db_rec:"التسجيلات المحفوظة",db_exp:"تصدير الكل (JSON)",db_imp:"استيراد JSON",db_logcsv:"تصدير سجل التجارب (CSV)",db_clear:"امسح كل حاجة",db_confirm:"تمسح كل التسجيلات والنتايج المحفوظة من المتصفح ده؟",
 db_name:"الاسم",db_src:"المصدر",db_dur:"المدة",db_date:"اتحفظ",db_replay:"إعادة عرض",db_use:"استخدم للتدريب",db_del:"مسح",db_empty:"مفيش تسجيلات محفوظة لسه. في صفحة بياناتك حمّل بيانات ودوس حفظ في القاعدة.",
 db_nores:"مفيش نتايج محفوظة لسه.",db_stor:"المساحة المستخدمة في المتصفح",db_recs:"تسجيل",db_ress:"نتيجة",db_results:"نتايج التدريب المحفوظة",
 db_compare:"قارن التسجيلات المختارة",db_pick2:"اختار تسجيلين على الأقل.",db_chan:"القناة:",db_cmpnote:`متوسط قدرة النطاقات على التسجيل كله (log10 µV²، لحد 40 نافذة 3 ثواني). الناس والجلسات بتختلف كتير، فقارن الأنماط مش الأرقام المفردة.`,
 db_save_runs:"احفظ البيانات المحمّلة في القاعدة",db_save_dev:"احفظ تسجيل الجهاز",db_save_res:"احفظ النتيجة دي",
 db_saved:k=>"اتحفظ "+k+" تسجيل في قاعدة بيانات المتصفح.",db_savedres:"اتحفظت النتيجة.",db_nodev:"مفيش تسجيل جهاز للحفظ لسه.",db_imported:k=>"اتستورد "+k+" تسجيل.",d_replay2:"إعادة العرض",
 l_vis:"رؤية (لسه مابُنيتش ومش مدّعينها)",l_vistxt:`<p>الفكرة: نسجّل إشارة، نخزنها كبيانات رقمية، نبعتها، وشخص تاني يستقبلها ويفهمها. النص الأول هندسة عادية وشغال هنا (تسجيل، تخزين، إعادة عرض، تصدير). <b>النص التاني مش موجود في العلم دلوقتي:</b> مفيش طريقة بتخلي مخ شخص تاني يفهم إشارة EEG مخزنة أو مبعوتة. NeuroBridge مابيدّعيش ده؛ بيفضل سؤال بحثي طويل المدى، يتدرس بحرص وبموافقة أخلاقية، لو اتدريس أصلاً.</p>`, d_btn:"درّب النموذج",d_res:"3. النتيجة",d_log:"سجل التجارب",d_logwarn:"انتبه: لو جرّبت إعدادات كتير واخترت الأعلى دقة اختبار، الرقم ده متفائل لأنه اتضبط على الاختبار. اعرض المدى مش أحسن صف.",
 d_dev:"جهاز EEG مباشر (تجريبي)",d_devtxt:`بيبث أرقام من جهاز عبر <b>USB serial</b> (Chrome أو Edge، ومحتاج HTTPS أو localhost). الجهاز بيطبع سطر لكل عينة: أرقام مفصولة بفاصلة، رقم لكل قناة. <b>ماتجربش على هاردوير حقيقي.</b> الأجهزة أحادية القناة بتدي إشارة حية وقدرة نطاقات، مش تصنيف تخيل حركة.`,
 d_devfs:"تردد الجهاز (هرتز)",d_devbaud:"Baud rate",d_devbtn:"وصّل الجهاز",d_replay:"4. إعادة العرض بنموذجك",
 loaded:"اتحمّل",ch:"قنوات",trials:"تجارب متعلّمة",nodata:"حمّل بيانات الأول.",needTrials:"محتاج 8 تجارب T1/T2 على الأقل من الفئتين، وقناتين على الأقل مختارين.",
 useCh:"القنوات المستخدمة (لتخيل الحركة اختار C3, Cz, C4):",
 r_train:"تجارب التدريب",r_test:"تجارب الاختبار",r_cv:"تحقق متقاطع على تجارب التدريب",r_acc:"دقة الاختبار",r_base:"خط الأساس (دايما أكتر فئة في التدريب)",r_conf:"مصفوفة الالتباس (الصفوف = الصح، الأعمدة = التوقع)",
 r_ctx:`للسياق: على مثال S${S} المدمج بالإعدادات الافتراضية دقة الاختبار ${(D.stats.test_acc_python*100).toFixed(1)}% على التشغيل ${D.replay_run}، لكن نفس الطريقة متوسطها ${(D.stats.all30_mean*100).toFixed(1)}% على 30 مشارك. مجموعات الاختبار الصغيرة متذبذبة: مع 15 تجربة، التجربة الواحدة = 6.7 نقطة.`,
 r_noise:n=>`مع ${n} تجارب اختبار بس، تجربة واحدة بتغيّر الدقة ${(100/n).toFixed(1)} نقطة. اعتبره تقدير تقريبي.`,
 dev_unsup:"Web Serial مش متاح في المتصفح ده. استخدم Chrome أو Edge على كمبيوتر.",dev_conn:"متوصل وبيستقبل",dev_err:"خطأ في الجهاز: ",
 e_title:"التجارب والنتائج",e_lead:`أرقام من تجارب المشروع في Python. 2-7: عيون مفتوحة مقابل مغلقة؛ 13-15: تخيل حركة على 30 مشارك؛ 16-20: أصوات حيوانات، مراحل النوم، الرجلين، الرمش، والحركة مقابل التخيل. كلها من بيانات PhysioNet وOpenNeuro العامة. وكل رقم جاي من سكربتات التجارب، مش من الصفحة دي.`,
 e2:"تجارب 2-3: قدرة ألفا، عيون مفتوحة مقابل مغلقة",e47:"تجارب 4-7: عيون مفتوحة مقابل مغلقة، دقة Random Forest",e13:"تخيل الحركة (تجارب 13-15)",e14:"تجربة 14: الإحصاء",e15:"تجربة 15: مصفوفة الالتباس",
 e_note:"العيون المفتوحة مقابل المغلقة إشارة سهلة وقوية (إيقاع ألفا). تخيل الحركة من 3 قنوات أصعب بكتير: حوالي 60% على 30 مشارك، مع فروق كبيرة بين الناس. مفيش حاجة هنا فك لأفكار دلالية.",
 e16:"تجربة 16: CAT مقابل DOG (تخيل صوت الحيوان)",e16txt:`<p><b>البيانات:</b> OpenNeuro ds004517 (7 مشاركين، BioSemi 64 قناة، 2048 هرتز)، عامة. كل تجربة بتعرض صورة (قطة واحدة أو كلب واحد)، وبعدين 5 ثواني تخيل صوت الحيوان. <b>الربط اتأكد:</b> كل الـ7 ملفات أحداث فيها 14 تجربة قطة/كلب (7 قطة، 7 كلب)، وكل حدث صورة بيتبعه حدث التخيل بتاعه بعد 2.1-2.6 ثانية، فكل تجربة اتطابقت مع ليبلها بمؤشر العينة.</p><p><b>الطريقة (اتحددت قبل النظر للنتايج، بدون ضبط):</b> مرجع الأذن، 256 هرتز، نافذة 0.5-5 ثانية بعد إشارة التخيل، لوغاريتم قدرة النطاقات (ثيتا، ألفا، بيتا، جاما منخفضة) على 64 قناة، LDA مع انكماش. بين المشاركين = نسيب مشارك برة؛ وقيم p من اختبار ثنائي الحدين واختبار تبديل الليبلات.</p><p><b>النتيجة: مفيش دليل فوق الصدفة.</b> بين المشاركين 50/98 تجربة صح (دقة متوازنة 51.0% &plusmn; 15.1%)، p ثنائي = 0.46، p تبديل = 0.48. داخل المشارك (7-fold CV، 14 تجربة لكل واحد): 42.9% في المتوسط، عند الصدفة أو أقل. نافذة تحكم قبل ظهور الصورة (الليبل مستحيل يتعرف) طلعت 58.2% (p = 0.14)، وده بيوضح قد إيه الصدفة لوحدها بتتذبذب مع 98 تجربة.</p><p><b>معنى ده:</b> بالبيانات العامة الصغيرة دي، خصائص قدرة النطاقات البسيطة مابتفرقش بين تخيل صوت قطة وتخيل صوت كلب. دي نتيجة سلبية، مش فشل في الكود، ومابتثبتش إن الإشارات مافيهاش معلومات.</p>`,
e17:"تجربة 17: صاحي مقابل نايم ومراحل النوم",e17txt:`<p><b>البيانات:</b> PhysioNet Sleep-EDF Expanded (sleep-cassette)، الليلة الأولى لأول 10 أشخاص (SC4001 لـSC4091، اتختاروا بقاعدة ثابتة مش بالنتيجة)، قناتين EEG (Fpz-Cz، Pz-Oz)، 100 هرتز، حقب 30 ثانية بليبلات من مقيّمين بشريين. الصحوة اتقصّت لـ30 دقيقة قبل وبعد النوم؛ 9,913 حقبة.</p><p><b>الطريقة:</b> لوغاريتم قدرة النطاقات (دلتا، ثيتا، ألفا، سيجما، بيتا) على القناتين، LDA مع انكماش، نسيب شخص برة، فكل شخص بيتختبر بنموذج ماشافهوش. بدون ضبط.</p><table><tr><th></th><th>Balanced accuracy (mean &plusmn; SD over 10 people)</th><th>Range</th><th>Chance</th><th>Wilcoxon p</th></tr><tr><td>Awake vs asleep</td><td>94.7% &plusmn; 1.9%</td><td>90.6-96.7%</td><td>50%</td><td>0.001</td></tr><tr><td>5 stages (W, N1, N2, N3, REM)</td><td>76.6% &plusmn; 5.0%</td><td>68.7-83.2%</td><td>20%</td><td>0.001</td></tr></table><p>لو خمّنا الفئة الأكثر دايماً هيبقى 81.8% لصاحي/نايم و43.7% لـ5 مراحل، فبنستخدم الدقة المتوازنة. الاستدعاء لكل مرحلة: W 74%، N1 59%، N2 72%، N3 86%، REM 81%.</p><p><b>تحفظات:</b> بالغين أصحاء، ليلة واحدة لكل واحد، وليبلات من خبراء على نفس التسجيلات؛ 10 أشخاص بس؛ والصحوة اتقصّت. ده بيفرق النوم من الصحوة في تسجيل معمل، ومش بيقرا أفكار. المصدر: Kemp et al., Sleep-EDF Expanded, PhysioNet (Open Data Commons Attribution License).</p>`,
 e18:"تجربة 18: الرجلين مقابل القبضتين (تخيل وتنفيذ)",e18txt:`<p><b>البيانات:</b> PhysioNet EEGMMIDB، التشغيل 5 (تنفيذ) والتشغيل 6 (تخيل)، 30 شخص، 160 هرتز. T1 القبضتين وT2 الرجلين.</p><p><b>الطريقة:</b> نوافذ 0.5-3.5 ثانية بعد الإشارة، سبع تركيبات خصائص وموديل على ثلاث مجموعات قنوات (قدرة النطاقات، CSP، FBCSP، Riemannian)، تحقق متقاطع خمس طيات مع فصل الأشخاص، فمحدش في مجموعة الاختبار كان في التدريب. الصدفة 50%، وبدون ضبط.</p><p><b>النتيجة:</b> تخيل الرجلين مقابل القبضتين: دقة متوازنة 64.4% على 30 شخص (أفضل تركيبة: Riemannian على C3/Cz/C4)، و20 من 30 فوق الصدفة، p = 0.0007. تنفيذ نفس الحركتين: 64.0% (قدرة النطاقات، منطقة الرجلين بـ7 قنوات)، و23 من 30 فوق الصدفة، p = 0.0002. الوسيط للشخص 57.1% و62.1%، والفرق بين الناس كبير (أقل واحد 37.5%).</p><p><b>معنى ده:</b> ينفع نفرق الرجلين من القبضتين بحوالي 64% لشخص الموديل ماشافهوش، أعلى من الصدفة بكتير لكنه بعيد عن أمر موثوق. دي نتيجة فئتين، مش تحكم في الرجل.</p>`,
 e19:"تجربة 19: الرمش، وعيون مفتوحة مقابل مغلقة",e19txt:`<p><b>البيانات:</b> PhysioNet EEGMMIDB، التشغيل 1 (عيون مفتوحة) والتشغيل 2 (مغلقة)، 30 شخص، قنوات أمامية Fp1/Fp2/AF7/AF8 مع قنوات وسطية وقذالية. مفيش قناة عين في البيانات، فبنستخدم الـEEG الأمامي كإشارة عين.</p><p><b>معدل الرمش:</b> كاشف بسيط لقمة أمامية (أكبر من 60 ميكروڤولت، 0.5-12 هرتز، أعلى في الأمامي من الوسطي) لقى 881 رمشة: 21.0 في الدقيقة بعيون مفتوحة مقابل 7.9 بعيون مغلقة، p = 0.00013، و22 من 30 شخص رمشوا أكتر والعين مفتوحة.</p><p><b>عيون مفتوحة مقابل مغلقة:</b> نوافذ ثانيتين بالليبلات المسجلة، مع فصل الأشخاص: 79.8% دقة متوازنة (LDA) و80.8% (Random Forest)، و30 من 30 فوق الصدفة، والصدفة 50%.</p><p><b>معنى ده:</b> إشارات العين السهلة بتتصرف زي المتوقع بالظبط، وده تأكيد إن المسار سليم. لكنه مش فك للرمش: اختبار الرمش مقابل عدمه طلع 95.8% بس لأن الليبلات جاية من نفس الكاشف، فالرقم ده بيقيس الكاشف.</p>`,
 e20:"تجربة 20: الحركة مقابل التخيل (خصائص حساسة للعضلات)",e20txt:`<p><b>البيانات:</b> PhysioNet EEGMMIDB، 64 قناة على فروة الرأس بتردد 160 هرتز. دي مش تسجيلات عضلات؛ قدرة النطاق 45-72 هرتز على الأقطاب الأمامية والوسطية والصدغية بتستخدم بس كخاصية شد العضلات بيرفعها.</p><p><b>الطريقة:</b> حركة منفذة مقابل متخيلة، 900 تجربة لكل مهمة، 30 شخص، تحقق متقاطع خمس طيات مع فصل الأشخاص، الصدفة 50%.</p><p><b>النتيجة: مفيش فصل.</b> شمال مقابل يمين: من 48.2% لـ51.0% في أربع تركيبات، مفيش واحدة فوق الصدفة (p من 0.23 لـ0.87). قبضتين مقابل رجلين: الخصائص الحساسة للعضلات طلعت 50.6% و52.6%؛ وتركيبة قدرة النطاقات العادية بس وصلت 58.6% (p = 0.002).</p><p><b>معنى ده:</b> نتيجة سلبية، بنقولها زي ما طلعت. بالبيانات دي، الحركة الحقيقية مابتتفرقش عن المتخيلة من فروة الرأس، والخصائص الحساسة للعضلات ماضافتش حاجة.</p>`,
 w_title:"إزاي خط المعالجة بيشتغل",w_play:"جرّب الفلتر على جزء حقيقي",w_playtxt:"إشارة C3 حقيقية من التسجيل المدمج (10 ثواني). الرمادي: خام. الملوّن: بعد الفلتر المختار.",
 how:[["1. التسجيل","EEG بيقيس تغيرات صغيرة جدا في الجهد على فروة الراس. هنا: 3 قنوات (C3 وCz وC4) فوق القشرة الحركية، 160 هرتز، من بيانات عامة."],["2. فلتر الترددات","بنسيب النطاق اللي بيتغير وقت تخيل الحركة (mu من 8 لـ13 وbeta من 13 لـ30) ونشيل الانجراف البطيء والضوضاء. في الصفحة الفلتر بيشتغل عينة عينة زي ما هيشتغل على بث لحظي."],["3. القص (Epochs)","بنقص نافذة من 0.5 لـ3.5 ثانية بعد كل إشارة (481 عينة). كل نافذة تجربة."],["4. الخصائص","قدرة النطاقات لكل قناة (DFT) وCSP: فلاتر مكانية بتخلي التباين مختلف أكتر حاجة بين تخيل اليسار واليمين. بناخد لوغاريتم التباين."],["5. المصنف","LDA بيرسم خط مستقيم واحد بين الفئتين. الدرجة الموجبة = T2 والسالبة = T1."],["6. تقييم صادق","بنختبر على تجارب النموذج ماشافهاش، ونعرض الدقة جنب خط أساس، ونعرض التفاوت بين الناس."]],
 l_title:"الحدود وخطة المستقبل",l_lim:"حدود علمية",l_road:"بحث مستقبلي (لسه مابُنيش)",l_hw:"الهاردوير (مقترح، مش مشترى)",
 lim:["بنصنف فئتين بس: تخيل القبضة اليسرى مقابل اليمنى.","الدقة حوالي 60% على 30 مشارك، ومن 27% لـ100% لكل شخص على تشغيل واحد.","بيانات قليلة لكل شخص (حوالي 45 تجربة) فالنتايج متذبذبة.","النموذج مرتبط بجهاز وإعداد واحد. الانتقال لجهاز EEG تاني معناه إعادة تدريب.","الارتباطات (زي انحياز التوقع مقابل الدقة) مش بتثبت أسباب.","مفيش حاجة هنا بتفك كلمات أو أفكار أو ذكريات."],
 road:["تحسين تسجيل الإشارة واستخدام هاردوير EEG حقيقي.","تصنيف أنماط عصبية أكثر اعتمادية.","دراسة مهام ذهنية أكتر (تجربة 16 مجرد خطوة أولى).","التعميم بين المشاركين.","محاكاة الترميز وفك الترميز الرقمي.","بحث آمن وعلمي صحيح للطرف المستقبل. نظام مخ لمخ سؤال طويل المدى مش حاجة اتبنت."],
 l_hwtxt:`<p>المقترح: هيدست استهلاكي زي NeuroSky MindWave Mobile 2 (قناة واحدة، السعر لازم يتأكد، حوالي 4,250 جنيه كان مذكور) مع كمبيوتر لمعالجة Python. ESP32 وشاشة OLED إضافات اختيارية لعرض النتايج؛ والـESP32 مش بيسجّل EEG لوحده.</p><p>الهيدست أحادي القناة ما يقدرش يعيد تجارب تخيل الحركة ذات الـ3 قنوات. <b>السلامة:</b> ماتوصّلش دوائر DIY بجسم شخص وهو متوصل بأجهزة بكهرباء الحيطة.</p>`,
 foot:"NeuroBridge مشروع بحثي لطالب (WE School for Applied Technology). البيانات: PhysioNet EEG Motor Movement/Imagery Dataset (عامة). الرسومات التزيينية في الموقع مش بيانات."
}};
let lang = (location.hash.includes("lang=ar") || (navigator.language||"").startsWith("ar")) ? "ar" : "en";
const L = () => T[lang];

/* ============================================================ DSP */
/* A band-pass filter = a cascade of biquads (second-order sections). One sample in, one out: causal, usable on a live stream. */
class Cascade{
  constructor(sos){this.sos=sos;this.z=sos.map(()=>[0,0]);}
  step(x){for(let k=0;k<this.sos.length;k++){const s=this.sos[k],z=this.z[k];const y=s[0]*x+z[0];z[0]=s[1]*x-s[4]*y+z[1];z[1]=s[2]*x-s[5]*y;x=y;}return x;}
}
/* Butterworth-style band-pass built from 2 high-pass + 2 low-pass biquads (4th order each). Used when the user picks a band. */
function rbjBandpass(lo,hi,fs){
  const Qs=[0.5412,1.3065], out=[];
  const mk=(f,Q,hp)=>{const w=2*Math.PI*f/fs,c=Math.cos(w),a=Math.sin(w)/(2*Q),a0=1+a;
    const b0=hp?(1+c)/2:(1-c)/2,b1=hp?-(1+c):(1-c),b2=b0;return [b0/a0,b1/a0,b2/a0,1,-2*c/a0,(1-a)/a0];};
  for(const Q of Qs)out.push(mk(lo,Q,true));
  for(const Q of Qs)out.push(mk(hi,Q,false));
  return out;
}
const BAND_HZ={mu:[8,13],mubeta:[8,30],exp:[13,30]};
function sosFor(band){return band==="exp"?D.sos_beta:rbjBandpass(...BAND_HZ[band],FS);}

/* Band power: Hann-windowed DFT of the raw analysis window (tables precomputed for speed). */
const COS=new Float64Array(WL),SIN=new Float64Array(WL),HANN=new Float64Array(WL);let HSS=0;
for(let m=0;m<WL;m++){COS[m]=Math.cos(2*Math.PI*m/WL);SIN[m]=Math.sin(2*Math.PI*m/WL);HANN[m]=0.5-0.5*Math.cos(2*Math.PI*m/(WL-1));HSS+=HANN[m]*HANN[m];}
function bandPowers(seg){
  let mean=0;for(let i=0;i<WL;i++)mean+=seg[i];mean/=WL;
  const w=new Float64Array(WL);for(let i=0;i<WL;i++)w[i]=(seg[i]-mean)*HANN[i];
  const df=FS/WL,out=BANDS.map(()=>0);
  for(let k=1;k<WL/2;k++){const f=k*df;if(f>=45)break;let re=0,im=0;
    for(let i=0;i<WL;i++){const m=(k*i)%WL;re+=w[i]*COS[m];im-=w[i]*SIN[m];}
    const p=(re*re+im*im)/(HSS*FS)*df*2;
    for(let b=0;b<BANDS.length;b++)if(f>=BANDS[b][1]&&f<BANDS[b][2])out[b]+=p;}
  return out;
}
/* CSP + LDA, written out so each step can be explained */
function cspFeatures(win,W){ // win: array of nch Float64Array(len); W: rows = spatial filters
  const n=win[0].length,f=[];
  for(const r of W){let s=0,s2=0;for(let i=0;i<n;i++){let z=0;for(let c=0;c<r.length;c++)z+=r[c]*win[c][i];s+=z;s2+=z*z;}const m=s/n;f.push(Math.log(s2/n-m*m));}
  return f;
}
function ldaDecision(f,w,b){let d=b;for(let i=0;i<f.length;i++)d+=w[i]*f[i];return d;}
function jacobi(A){ // eigen-decomposition of a symmetric matrix: returns {vals, vecs (columns)}
  const n=A.length,a=A.map(r=>r.slice()),V=A.map((_,i)=>A.map((_,j)=>i===j?1:0));
  for(let sweep=0;sweep<60;sweep++){let off=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)off+=a[i][j]*a[i][j];if(off<1e-24)break;
    for(let p=0;p<n;p++)for(let q=p+1;q<n;q++){if(Math.abs(a[p][q])<1e-30)continue;
      const th=(a[q][q]-a[p][p])/(2*a[p][q]),t=Math.sign(th||1)/(Math.abs(th)+Math.sqrt(th*th+1)),c=1/Math.sqrt(t*t+1),s=t*c;
      for(let k=0;k<n;k++){const akp=a[k][p],akq=a[k][q];a[k][p]=c*akp-s*akq;a[k][q]=s*akp+c*akq;}
      for(let k=0;k<n;k++){const apk=a[p][k],aqk=a[q][k];a[p][k]=c*apk-s*aqk;a[q][k]=s*apk+c*aqk;}
      for(let k=0;k<n;k++){const vkp=V[k][p],vkq=V[k][q];V[k][p]=c*vkp-s*vkq;V[k][q]=s*vkp+c*vkq;}}}
  return {vals:a.map((r,i)=>r[i]),vecs:V};
}
const matMul=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,v,k)=>s+v*B[k][j],0)));
const transpose=A=>A[0].map((_,j)=>A.map(r=>r[j]));
function fitCSP(X,y,nComp){ // X: trials x [nch x T]
  const nch=X[0].length,cov=[0,1].map(()=>Array.from({length:nch},()=>new Float64Array(nch))),cnt=[0,0];
  X.forEach((e,t)=>{const c=y[t],C=Array.from({length:nch},()=>new Float64Array(nch));let tr=0;
    for(let i=0;i<nch;i++)for(let j=i;j<nch;j++){let s=0;for(let k=0;k<e[i].length;k++)s+=e[i][k]*e[j][k];C[i][j]=C[j][i]=s;}
    for(let i=0;i<nch;i++)tr+=C[i][i];
    for(let i=0;i<nch;i++)for(let j=0;j<nch;j++)cov[c][i][j]+=C[i][j]/tr;cnt[c]++;});
  const c0=cov[0].map(r=>Array.from(r,v=>v/cnt[0])),c1=cov[1].map(r=>Array.from(r,v=>v/cnt[1]));
  const Cs=c0.map((r,i)=>r.map((v,j)=>v+c1[i][j])), eg=jacobi(Cs);
  const P=transpose(eg.vecs).map((row,i)=>row.map(v=>v/Math.sqrt(eg.vals[i]))); // whitening
  const S0=matMul(matMul(P,c0),transpose(P)), e2=jacobi(S0);
  const order=e2.vals.map((v,i)=>[v,i]).sort((a,b)=>b[0]-a[0]).map(o=>o[1]);
  const Wall=order.map(i=>matMul([transpose(e2.vecs)[i]],P)[0]);   // rows sorted by eigenvalue, largest first
  if(nComp>=nch)return Wall;
  const h=nComp/2;return [...Wall.slice(0,h),...Wall.slice(nch-h)];
}
function solve(A,b){ // Gauss-Jordan for small systems
  const n=A.length,M=A.map((r,i)=>[...r,b[i]]);
  for(let c=0;c<n;c++){let p=c;for(let r=c+1;r<n;r++)if(Math.abs(M[r][c])>Math.abs(M[p][c]))p=r;[M[c],M[p]]=[M[p],M[c]];
    for(let r=0;r<n;r++)if(r!==c){const f=M[r][c]/M[c][c];for(let k=c;k<=n;k++)M[r][k]-=f*M[c][k];}}
  return M.map((r,i)=>r[n]/r[i]);
}
function fitLDA(F,y,shrink){
  const p=F[0].length,m=[0,1].map(()=>new Float64Array(p)),cnt=[0,0];
  F.forEach((f,t)=>{cnt[y[t]]++;for(let i=0;i<p;i++)m[y[t]][i]+=f[i];});
  for(let c=0;c<2;c++)for(let i=0;i<p;i++)m[c][i]/=cnt[c];
  const Sg=Array.from({length:p},()=>new Float64Array(p)),n=F.length;
  F.forEach((f,t)=>{for(let i=0;i<p;i++)for(let j=0;j<p;j++)Sg[i][j]+=(f[i]-m[y[t]][i])*(f[j]-m[y[t]][j])/n;});
  let tr=0;for(let i=0;i<p;i++)tr+=Sg[i][i];
  for(let i=0;i<p;i++)for(let j=0;j<p;j++)Sg[i][j]=(1-shrink)*Sg[i][j]+(i===j?shrink*tr/p:0);
  const w=solve(Sg.map(r=>Array.from(r)),Array.from(m[1],(v,i)=>v-m[0][i]));
  let wm=0;for(let i=0;i<p;i++)wm+=w[i]*(m[0][i]+m[1][i]);
  return {w,b:-0.5*wm+Math.log(cnt[1]/cnt[0])};
}

/* ============================================================ FILE READERS */
function resample(a,fsIn){
  if(Math.abs(fsIn-FS)<1e-6)return Float64Array.from(a);
  const n=Math.floor((a.length-1)*FS/fsIn)+1,o=new Float64Array(n),r=fsIn/FS;
  for(let i=0;i<n;i++){const x=i*r,i0=Math.floor(x),fr=x-i0;o[i]=a[i0]*(1-fr)+(a[Math.min(i0+1,a.length-1)])*fr;}
  return o;
}
function cleanLabel(s){return s.replace(/^EEG[\s-]*/i,"").replace(/[-\s]*(REF|LE|A1|A2)$/i,"").replace(/[.\s]+$/,"").trim();}
function subjFromName(n){const m=n.match(/S0*(\d+)/i);return m?"S"+m[1]:n.replace(/\.[^.]+$/,"");}
function parseEDF(buf,name){
  const td=new TextDecoder("latin1"),str=(o,l)=>td.decode(new Uint8Array(buf,o,l)).trim();
  const hdr=+str(184,8);let nrec=+str(236,8);const dur=+str(244,8),ns=+str(252,4);
  let o=256;const field=len=>{const a=[];for(let i=0;i<ns;i++){a.push(str(o,len));o+=len;}return a;};
  const labels=field(16);field(80);const dim=field(8),pmin=field(8).map(Number),pmax=field(8).map(Number),dmin=field(8).map(Number),dmax=field(8).map(Number);field(80);
  const nsamp=field(8).map(Number);field(32);
  const recBytes=nsamp.reduce((s,v)=>s+v*2,0);if(!(nrec>0))nrec=Math.floor((buf.byteLength-hdr)/recBytes);
  const dv=new DataView(buf),sig=labels.map((l,i)=>/annotations/i.test(l)?null:new Float64Array(nrec*nsamp[i]));
  const ann=[];let p=hdr;
  for(let r=0;r<nrec;r++)for(let i=0;i<ns;i++){
    if(sig[i]===null){const txt=td.decode(new Uint8Array(buf,p,nsamp[i]*2));
      for(const tal of txt.split("\x00")){const m=tal.match(/^([+-][\d.]+)(?:\x15([\d.]+))?\x14([\s\S]*)$/);
        if(m)for(const t of m[3].split("\x14"))if(t.trim())ann.push({t:+m[1],text:t.trim()});}}
    else{const sc=/^m?V$/i.test(dim[i])?(dim[i]==="V"?1e6:1e3):1,g=(pmax[i]-pmin[i])/(dmax[i]-dmin[i]);
      for(let j=0;j<nsamp[i];j++)sig[i][r*nsamp[i]+j]=((dv.getInt16(p+2*j,true)-dmin[i])*g+pmin[i])*sc;}
    p+=nsamp[i]*2;}
  const chans=[],data=[];
  labels.forEach((l,i)=>{if(sig[i]){chans.push(cleanLabel(l));data.push(resample(sig[i],nsamp[i]/dur));}});
  const events=ann.filter(a=>/^T[012]$/.test(a.text)).map(a=>({s:Math.round(a.t*FS),label:a.text,dur:0}));
  return {name,subj:subjFromName(name),kind:"EDF",channels:chans,signal:data,events,n:data[0].length};
}
function parseCSV(text,name,fsIn){
  const lines=text.split(/\r?\n/).filter(l=>l.trim()&&!l.trim().startsWith("#"));
  const delim=lines[0].includes(",")?",":(lines[0].includes("\t")?"\t":(lines[0].includes(";")?";":/\s+/));
  const rows=lines.map(l=>l.trim().split(delim).map(x=>x.trim()));
  const isNum=x=>x!==""&&!isNaN(+x);let header=null,start=0;
  if(rows[0].some(x=>!isNum(x))){header=rows[0];start=1;}
  const nc=rows[start].length,names=header||Array.from({length:nc},(_,i)=>"Ch"+(i+1));
  const tcol=names.findIndex(n=>/^(time|timestamp|t|sample|index|ms)$/i.test(n)),lcol=names.findIndex(n=>/^(label|marker|event|trigger|class)$/i.test(n));
  const cols=[];names.forEach((n,i)=>{if(i!==tcol&&i!==lcol)cols.push(i);});
  const n=rows.length-start,data=cols.map(()=>new Float64Array(n));
  for(let r=0;r<n;r++)cols.forEach((c,k)=>{data[k][r]=+rows[start+r][c];});
  const map=v=>{v=(v||"").toString().trim().toLowerCase();if(v==="t1"||v==="1"||v==="left")return"T1";if(v==="t2"||v==="2"||v==="right")return"T2";if(v==="t0"||v==="0"||v==="rest")return"T0";return null;};
  const events=[];if(lcol>=0){let prev=null;for(let r=0;r<n;r++){const v=map(rows[start+r][lcol]);if(v&&v!==prev)events.push({s:Math.round(r*FS/fsIn),label:v,dur:0});if(v)prev=v;else prev=null;}}
  return {name,subj:subjFromName(name),kind:"CSV",channels:cols.map(c=>names[c]),signal:data.map(a=>resample(a,fsIn)),events,n:resample(data[0],fsIn).length};
}

/* ============================================================ PLAYER (signal + features + prediction + accuracy) */
const PLAYER_HTML=`
<div class="badge-row"><span class="badge" data-r="badge"></span> <span class="mute" data-r="dsname"></span></div>
<div class="grid2" style="margin-top:8px">
 <section class="card"><h2 data-i="h_signal"></h2><div class="phase" data-r="phase"></div><canvas class="sig" data-r="sig"></canvas>
  <div class="controls"><button data-r="play"></button><button data-r="restart" data-i="restart"></button><span class="mute" data-i="speed"></span>
  <select data-r="speed"><option value="1">1x</option><option value="2">2x</option><option value="4">4x</option></select><span class="mute" data-r="clock"></span></div></section>
 <div class="col">
  <div class="card"><h2 data-i="h_pred"></h2>
   <div class="row"><div class="lab" data-i="p_t1"></div><div class="bar"><i data-r="b1" style="background:var(--t1)"></i><span data-r="v1"></span></div></div>
   <div class="row"><div class="lab" data-i="p_t2"></div><div class="bar"><i data-r="b2" style="background:var(--t2)"></i><span data-r="v2"></span></div></div>
   <div class="big" data-r="predtxt">-</div><div class="mute" data-r="truth"></div></div>
  <div class="card"><h2 data-i="h_acc"></h2><div class="big" data-r="acc">-</div><div class="mute" data-r="accsub"></div><div class="hist" data-r="hist"></div></div>
  <div class="card"><h2 data-i="h_feat"></h2><canvas class="bands" data-r="bands"></canvas><div class="mute" style="font-size:12px" data-i="bands_note"></div><table data-r="csptab" style="margin-top:8px"></table></div>
 </div></div>`;

class Player{
  constructor(root){
    root.innerHTML=PLAYER_HTML;this.root=root;this.q=r=>root.querySelector(`[data-r=${r}]`);
    this.speed=1;this.active=false;this.ds=null;this.model=null;
    this.q("play").onclick=()=>{if(!this.ds)return;if(this.pos>=this.ds.n&&!this.ds.live)this.reset();else this.playing=!this.playing;this.last0=performance.now();this.refresh();};
    this.q("restart").onclick=()=>{this.reset();};
    this.q("speed").onchange=e=>{this.speed=+e.target.value;};
    this.last0=performance.now();
  }
  load(ds,model,opt={}){ // ds: {signal[nch] Float64Array, channels, events, n, fs=160, name, badge}
    this.ds=ds;this.model=model;this.opt=opt;this.nch=ds.signal.length;
    this.evs=ds.events.filter(e=>e.s<ds.n);
    this.trials=model&&model.W?this.evs.filter(e=>e.label!=="T0"&&e.s+WS+WL<=ds.n).map(e=>({...e,training:opt.isTraining?opt.isTraining(e):false})):[];
    this.reset();
  }
  reset(){
    const d=this.ds;if(!d)return;
    const sosB=this.model&&this.model.sosBeta,sosV=D.sos_view;
    this.fB=[];this.fV=[];this.beta=[];this.view=[];
    for(let c=0;c<this.nch;c++){this.fB.push(sosB?new Cascade(sosB):null);this.fV.push(new Cascade(sosV));this.beta.push(new Float64Array(d.signal[c].length));this.view.push(new Float32Array(d.signal[c].length));}
    this.pos=0;this.playT=0;this.correct=0;this.total=0;this.res=[];this.nextT=0;this.lastRes=null;this.playing=true;this.sel=-1;this.lastBp=null;
    const b=this.q("badge");b.className="badge "+(d.live?"b-live":(d.real?"b-real":"b-user"));b.textContent=d.live?L().live_b:(d.real?L().real_b:L().user_b);
    this.q("dsname").textContent=d.name||"";
    this.clearPred();this.renderAcc();this.drawBands(null);this.refresh();this.last0=performance.now();
  }
  clearPred(){this.q("predtxt").textContent="-";this.q("predtxt").className="big";this.q("truth").textContent=this.trials.length?L().wait:L().nolabel;this.setBars(null);this.q("csptab").innerHTML="";}
  refresh(){this.q("play").textContent=this.playing?L().play:L().playb;this.q("badge").textContent=this.ds?(this.ds.live?L().live_b:(this.ds.real?L().real_b:L().user_b)):"";
    if(this.ds){this.renderAcc();if(this.sel>=0)this.showRes(this.res[this.sel]);else if(this.lastRes)this.showRes(this.lastRes);else this.clearPred();this.drawBands(this.lastBp);}}
  advance(target){
    const d=this.ds,m=this.model;
    while(this.pos<target&&this.pos<d.n&&(!d.live||this.pos<d.avail)){
      const p=this.pos;
      for(let c=0;c<this.nch;c++){const x=d.signal[c][p];this.view[c][p]=this.fV[c].step(x);if(this.fB[c])this.beta[c][p]=this.fB[c].step(x);}
      this.pos++;
      while(this.nextT<this.trials.length&&this.pos>=this.trials[this.nextT].s+WS+WL){this.decide(this.trials[this.nextT],this.nextT);this.nextT++;}
      if(!this.trials.length&&this.pos>=WL&&this.pos%80===0){const a=this.pos-WL;this.lastBp=d.signal.map(ch=>bandPowers(ch.subarray(a,this.pos)));this.drawBands(this.lastBp);}
    }
  }
  decide(e,idx){
    const a=e.s+WS,b=a+WL,m=this.model,win=this.beta.map(x=>x.subarray(a,b));
    const f=cspFeatures(win,m.W),dd=ldaDecision(f,m.w,m.b),p2=1/(1+Math.exp(-dd)),pred=dd>0?"T2":"T1";
    const bp=this.ds.signal.map(ch=>bandPowers(ch.subarray(a,b)));
    const ok=pred===e.label,r={e,f,d:dd,p2,pred,ok,bp,training:e.training,i:this.res.length};
    if(!e.training){this.total++;if(ok)this.correct++;}
    this.res.push(r);this.lastRes=r;this.sel=-1;this.lastBp=bp;this.showRes(r);this.renderAcc();this.drawBands(bp);
  }
  setBars(p2){const q=this.q;q("b1").style.width=p2==null?"50%":((1-p2)*100)+"%";q("b2").style.width=p2==null?"50%":(p2*100)+"%";q("v1").textContent=p2==null?"":((1-p2)*100).toFixed(1)+"%";q("v2").textContent=p2==null?"":(p2*100).toFixed(1)+"%";}
  showRes(r){
    if(!r)return;const t=L(),q=this.q,conf=Math.max(r.p2,1-r.p2)*100;
    this.setBars(r.p2);
    q("predtxt").textContent=`${t.pred}: ${r.pred}  (${conf.toFixed(1)}%)`;
    q("predtxt").className="big "+(r.training?"mute":(r.ok?"ok":"bad"));
    q("truth").innerHTML=`${t.truth}: <b>${r.e.label}</b> · `+(r.training?`<span class="warn">${t.tr_note}</span>`:(r.ok?`<span class="ok">${t.correct}</span>`:`<span class="bad">${t.wrong}</span>`));
    let h=`<tr><th>${t.csp_h}</th>`+r.f.map((_,i)=>`<th>F${i+1}</th>`).join("")+"</tr>";
    h+=`<tr><td>log-var</td>`+r.f.map(v=>`<td>${v.toFixed(3)}</td>`).join("")+"</tr>";
    h+=`<tr><td>LDA score</td><td colspan="${r.f.length}">${r.d.toFixed(3)}</td></tr>`;q("csptab").innerHTML=h;
  }
  renderAcc(){
    const t=L(),q=this.q;q("acc").textContent=this.total?(this.correct/this.total*100).toFixed(1)+"%":"-";
    q("accsub").textContent=this.total?t.acc_sub(this.correct,this.total):"";
    q("hist").innerHTML=this.res.map((r,i)=>`<span data-k="${i}" class="${i===this.sel?"sel":""}" style="background:${r.training?"#64748b":(r.ok?"var(--ok)":"var(--bad)")}" title="${r.training?t.training_t:t.trial+" "+(i+1)}">${i+1}</span>`).join("");
    q("hist").querySelectorAll("span").forEach(s=>s.onclick=()=>{this.sel=+s.dataset.k;this.renderAcc();this.showRes(this.res[this.sel]);this.drawBands(this.res[this.sel].bp);});
  }
  fit(cv){const r=cv.getBoundingClientRect(),dpr=window.devicePixelRatio||1;if(cv.width!==Math.round(r.width*dpr)){cv.width=Math.round(r.width*dpr);cv.height=Math.round(r.height*dpr);}const g=cv.getContext("2d");g.direction="ltr";g.setTransform(dpr,0,0,dpr,0,0);return [g,r.width,r.height];}
  drawSignal(){
    const SEC=6,cv=this.q("sig"),[g,W,H]=this.fit(cv);g.clearRect(0,0,W,H);if(!this.ds)return;
    const nch=this.nch,nvis=SEC*FS,i1=this.pos,i0=i1-nvis,lane=H/Math.min(nch,8),left=46,X=i=>left+(i-i0)/nvis*(W-left-6);
    for(const e of this.evs){if(e.s>i1||e.s+WS+WL<i0)continue;
      if(e.label!=="T0"&&this.trials.length){const a=Math.max(e.s+WS,i0),b=Math.min(e.s+WS+WL,i1);if(b>a){g.fillStyle=e.label==="T1"?"rgba(251,191,36,.12)":"rgba(167,139,250,.14)";g.fillRect(X(a),0,X(b)-X(a),H);}}
      g.strokeStyle="#3b4f78";g.setLineDash([4,4]);g.beginPath();g.moveTo(X(e.s),0);g.lineTo(X(e.s),H);g.stroke();g.setLineDash([]);
      g.fillStyle=e.label==="T0"?"#8fa2c2":(e.label==="T1"?"#fbbf24":"#a78bfa");g.font="12px system-ui";g.fillText(e.label==="T0"?L().rest:"cue "+e.label,X(e.s)+4,14);}
    const maxCh=Math.min(nch,8);
    for(let c=0;c<maxCh;c++){const y0=lane*c+lane/2,a=Math.max(0,Math.floor(i0)),b=Math.floor(i1);let s2=0,n=0;for(let i=a;i<b;i+=4){s2+=this.view[c][i]**2;n++;}
      const sd=Math.sqrt(s2/Math.max(n,1)),sc=(lane*0.42)/Math.max(20,sd*3.2);
      g.strokeStyle="#24324f";g.beginPath();g.moveTo(left,y0);g.lineTo(W,y0);g.stroke();
      g.fillStyle=COLORS[c%8];g.font="bold 13px system-ui";g.fillText(this.ds.channels[c],8,y0+5);
      g.strokeStyle=COLORS[c%8];g.lineWidth=1.2;g.beginPath();let st=false;
      for(let i=a;i<b;i++){const x=X(i),y=y0-this.view[c][i]*sc;if(!st){g.moveTo(x,y);st=true;}else g.lineTo(x,y);}g.stroke();g.lineWidth=1;}
    g.fillStyle="#8fa2c2";g.font="11px system-ui";g.fillText("1-40 Hz view, µV (auto scale)",left+4,H-4);
  }
  drawBands(bp){
    const [g,W,H]=this.fit(this.q("bands"));g.clearRect(0,0,W,H);
    if(!bp){g.fillStyle="#8fa2c2";g.font="13px system-ui";g.fillText(L().wait,10,24);return;}
    const nch=bp.length,gw=(W-20)/BANDS.length,base=H-22,top=8,vals=bp.map(ch=>ch.map(v=>Math.log10(Math.max(v,1e-6))));
    let mn=Infinity,mx=-Infinity;vals.forEach(ch=>ch.forEach(v=>{mn=Math.min(mn,v);mx=Math.max(mx,v);}));mn=Math.min(mn,0)-0.2;mx+=0.2;
    for(let b=0;b<BANDS.length;b++){const bw=(gw-10)/nch;
      for(let c=0;c<nch;c++){const h=(vals[c][b]-mn)/(mx-mn)*(base-top),x=10+b*gw+c*bw;g.fillStyle=COLORS[c%8];g.fillRect(x,base-h,bw-2,h);
        if(nch<=4){g.fillStyle="#e6edf7";g.font="10px system-ui";g.fillText(vals[c][b].toFixed(1),x,base-h-2);}}
      g.fillStyle="#8fa2c2";g.font="11px system-ui";g.fillText(BANDS[b][0]+" "+BANDS[b][1]+"-"+BANDS[b][2],10+b*gw,H-6);}
  }
  tick(now){
    if(!this.ds||!this.active)return;const dt=Math.min((now-this.last0)/1000,0.25);this.last0=now;
    if(this.ds.live){this.advance(this.ds.avail);}
    else if(this.playing&&this.pos<this.ds.n){this.playT+=dt*this.speed;this.advance(Math.min(this.ds.n,Math.floor(this.playT*FS)));}
    if(!this.ds.live&&this.pos>=this.ds.n&&this.playing){this.playing=false;this.refresh();this.q("phase").textContent=L().done2;}
    let cur=null;for(const e of this.evs){if(e.s<=this.pos)cur=e;else break;}
    if(this.pos<this.ds.n||this.ds.live){const ph=this.q("phase");if(cur&&this.trials.length||cur&&cur.label==="T0"){ph.textContent=cur.label==="T0"?L().rest:(cur.label==="T1"?L().imag_t1:L().imag_t2);ph.style.color=cur.label==="T1"?"var(--t1)":cur.label==="T2"?"var(--t2)":"var(--txt)";}else ph.textContent=this.trials.length?"":"";}
    this.q("clock").textContent=(this.pos/FS).toFixed(1)+" s"+(this.ds.live?"":" / "+(this.ds.n/FS).toFixed(0)+" s");
    this.drawSignal();
  }
}

/* ============================================================ i18n + router */
function fillI18n(){
  const t=L();document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";
  document.querySelectorAll("[data-i]").forEach(el=>{const v=t[el.dataset.i];if(typeof v==="string"){if("html" in el.dataset||/<[a-z]/.test(v))el.innerHTML=v;else el.textContent=v;}});
  $("lang").textContent=lang==="ar"?"English":"العربية";
}
const PAGES=["home","demo","data","msg","db","exp","lamp"];let curPage="home";
function route(){
  const h=(location.hash.replace(/^#\/?/,"").split("?")[0])||"home";curPage=PAGES.includes(h)?h:"home";
  PAGES.forEach(p=>{$("p-"+p).classList.toggle("on",p===curPage);});
  document.querySelectorAll("nav a").forEach(a=>a.classList.toggle("on",a.dataset.p===curPage));
  demoP.active=curPage==="demo";userP.active=curPage==="data";dbP.active=curPage==="db";if(curPage==="db")refreshDB();if(curPage==="demo")demoP.last0=performance.now();if(curPage==="data")userP.last0=performance.now();
  window.scrollTo(0,0);
}

/* ============================================================ STATIC PAGES */
function renderStatic(){
  const t=L();
  $("flow").innerHTML=t.flow.map(f=>`<div class="step ${f[2]==="future"?"future":""}">${f[0]}<small>${f[1]}</small><span class="badge b-${f[2]==="future"?"future":"done"}" style="${f[2]==="limited"?"background:#fbbf24":""}">${t[f[2]]}</span></div>`).join("");
  $("statusTab").innerHTML=t.st.map(r=>{const done=/^(Completed|Working|مكتمل|شغال)/.test(r[1]);return `<tr><td>${r[0]}</td><td class="${done?"ok":"warn"}">${r[1]}</td></tr>`;}).join("");
  const bar=(l,v,max,suf)=>`<div class="r"><b>${l}</b><div style="width:${Math.max(2,v/max*60)}%"></div><em>${v}${suf}</em></div>`;
  $("expAlpha").innerHTML=bar("Eyes open (all channels)",29.5484,160," ")+bar("Eyes closed (all channels)",153.5389,160," ")+bar("O1 open",47.9233,650," ")+bar("O1 closed",642.0545,650," ")+bar("O2 open",40.2898,650," ")+bar("O2 closed",610.9345,650," ")+bar("P3 open",39.4882,650," ")+bar("P3 closed",183.3652,650," ")+bar("P4 open",28.8498,650," ")+bar("P4 closed",208.4678,650," ")+`<p class="mute">Closed/open ≈ 5.2x (+419.6%). Alpha power, values as reported.</p>`;
  $("expRF").innerHTML=bar("Exp 4: RF v1 (8 train / 2 test participants)",71.67,100,"%")+bar("Exp 5: RF v2 (40 features, 4 channels)",78.33,100,"%")+bar("Exp 6: GroupKFold, 10 participants",71.00,100,"% ±6.72")+bar("Exp 7: GroupKFold, 30 participants, 900 segments",78.00,100,"% ±2.76");
  $("t13").innerHTML=`<tr><th>Exp 13 (beta 13-30 Hz, CSP+LDA, 5-fold GroupKFold)</th><th></th></tr>`+[["Participants / trials","30 / 1350"],["Accuracy","60.59%"],["Balanced accuracy","60.57%"],["Dummy baseline accuracy","50.59%"],["Mean participant BA","60.55% (SD 12.20%)"],["Best participant","Subject 29: 100%"],["Lowest participant","Subject 28: 45.36%"]].map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join("");
  $("t14").innerHTML=[["Median BA","57.56%"],["Participants above / equal / below 50%","25 / 1 / 4"],["Bootstrap 95% CI","56.52%-65.11%"],["One-sided Wilcoxon p","0.000016"],["Exact sign test p","0.000052"],["Recall T1 / T2","62.26% / 58.84%"],["T1 vs T2 recall (paired Wilcoxon) p","0.745667"]].map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join("");
  $("cm15").innerHTML=`<tr><th></th><th>Pred T1</th><th>Pred T2</th></tr><tr><th>Actual T1</th><td>426</td><td>257</td></tr><tr><th>Actual T2</th><td>275</td><td>392</td></tr>`;
  $("e15txt").innerHTML="Prediction bias vs participant balanced accuracy: Spearman -0.6049, p = 0.000399. Association, not causation.";
}

/* ============================================================ YOUR DATA: load, train, evaluate */
const demoP=new Player($("demoPlayer")),userP=new Player($("userPlayer"));
let RUNS=[],SELCH=[],LOG=[],lastModel=null;
const normCh=s=>s.toLowerCase();

function runsFromEmbedded(){
  const mk=(name,run)=>({subj:"S"+S,name,kind:"embedded",channels:D.channels.slice(),signal:run.signal.map(a=>Float64Array.from(a)),events:run.events.map(e=>({s:e.s,label:e.label,dur:0})),n:run.signal[0].length,real:true});
  const tr=D.train_runs_data.map(r=>mk(`S${S} run ${r.run}`,r));
  return [...tr,mk(`S${S} run ${D.replay_run}`,{signal:D.signal,events:D.events})];
}
function onRuns(){
  const div=$("runs");
  if(!RUNS.length){div.innerHTML="";$("chanSel").innerHTML="";return;}
  div.innerHTML=RUNS.map((r,i)=>{const nt=r.events.filter(e=>e.label==="T1"||e.label==="T2").length;return `<div class="mute">• ${r.name} (${r.kind}): ${(r.n/FS).toFixed(0)} s, ${r.channels.length} ${L().ch}, ${nt} ${L().trials} · ${L().r_part}: <input class="subj" data-k="${i}" value="${r.subj}" size="6" style="padding:2px 6px"></div>`;}).join("");
  div.querySelectorAll("input.subj").forEach(inp=>inp.onchange=()=>{RUNS[+inp.dataset.k].subj=inp.value.trim()||"?";fillTarget();});
  fillTarget();
  // channels common to all runs
  let common=RUNS[0].channels.filter(c=>RUNS.every(r=>r.channels.some(x=>normCh(x)===normCh(c))));
  if(common.length===0)common=RUNS[0].channels.slice(0,8);
  const def=["C3","Cz","C4"].filter(c=>common.some(x=>normCh(x)===normCh(c)));
  SELCH=(def.length===3?def:common.slice(0,3)).map(normCh);
  $("chanSel").innerHTML=`<div class="mute" style="margin-top:8px">${L().useCh}</div><div class="chk">`+common.slice(0,70).map(c=>`<label><input type="checkbox" data-ch="${c}" ${SELCH.includes(normCh(c))?"checked":""}>${c}</label>`).join("")+`</div>`;
  $("chanSel").querySelectorAll("input").forEach(i=>i.onchange=()=>{SELCH=[...$("chanSel").querySelectorAll("input:checked")].map(x=>normCh(x.dataset.ch));setComp();previewRuns();});
  setComp();previewRuns();
}
function previewRuns(){
  if(!RUNS.length)return;const r=RUNS[RUNS.length-1],ix=SELCH.map(n=>r.channels.findIndex(c=>normCh(c)===n)).filter(i=>i>=0);if(!ix.length)return;
  userP.load({signal:ix.map(c=>r.signal[c]),channels:ix.map(c=>r.channels[c]),events:r.events,n:r.n,name:r.name+" (preview, no model yet)",real:r.kind==="embedded"},null);
}
function setComp(){const n=SELCH.length,opts=[];for(let k=2;k<n;k+=2)opts.push(k);if(n>=2)opts.push(n);const s=$("ncomp"),old=s.value;s.innerHTML=[...new Set(opts)].map(k=>`<option value="${k}">${k}</option>`).join("");if([...s.options].some(o=>o.value===old))s.value=old;else s.value=String(n>=2?n:2);}
async function addFiles(files){
  const fs=+$("csvFs").value||160,out=[];
  for(const f of files){try{
    if(/\.edf$/i.test(f.name))out.push(parseEDF(await f.arrayBuffer(),f.name));
    else out.push(parseCSV(await f.text(),f.name,fs));
  }catch(e){$("trainMsg").textContent="Could not read "+f.name+": "+e.message;}}
  if(out.length){RUNS=out;LOG=LOG;onRuns();$("trainMsg").textContent="";}
}
$("drop").onclick=()=>$("file").click();$("file").onchange=e=>addFiles(e.target.files);
$("drop").ondragover=e=>{e.preventDefault();$("drop").classList.add("over");};$("drop").ondragleave=()=>$("drop").classList.remove("over");
$("drop").ondrop=e=>{e.preventDefault();$("drop").classList.remove("over");addFiles(e.dataTransfer.files);};
$("loadEx").onclick=()=>{RUNS=runsFromEmbedded();onRuns();};
$("dlCsv").onclick=()=>{ // real S29 run 12 excerpt, in the CSV format the page accepts
  const n=D.signal[0].length,lab=new Array(n).fill("");D.events.forEach(e=>{lab[e.s]=e.label;});
  let s="time,C3,Cz,C4,label\n";for(let i=0;i<n;i++)s+=(i/FS).toFixed(4)+","+D.signal.map(c=>c[i]).join(",")+","+lab[i]+"\n";
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([s],{type:"text/csv"}));a.download=`neurobridge_sample_S${S}_run${D.replay_run}.csv`;a.click();
};

/* epochs from a run: causal filter, cut 0.5-3.5 s after each cue */
function epochsFrom(run,chIdx,sos){
  const filt=chIdx.map(c=>{const f=new Cascade(sos),x=run.signal[c];const o=new Float64Array(x.length);for(let i=0;i<x.length;i++)o[i]=f.step(x[i]);return o;});
  const X=[],y=[],ev=[];
  for(const e of run.events){if(e.label==="T0"||e.s+WS+WL>run.n)continue;X.push(filt.map(a=>a.subarray(e.s+WS,e.s+WS+WL)));y.push(e.label==="T1"?0:1);ev.push(e);}
  return {X,y,ev};
}
function fitPipeline(X,y,nComp,shrink){const W=fitCSP(X,y,nComp),F=X.map(e=>cspFeatures(e,W)),l=fitLDA(F,y,shrink);return {W,w:l.w,b:l.b};}
function predictAcc(m,X,y){let ok=0;const conf=[[0,0],[0,0]];X.forEach((e,i)=>{const d=ldaDecision(cspFeatures(e,m.W),m.w,m.b),p=d>0?1:0;conf[y[i]][p]++;if(p===y[i])ok++;});return {acc:ok/X.length,conf};}
function crossVal(X,y,nComp,shrink,k=5){ // simple k-fold on training trials; refits CSP inside each fold
  const idx=X.map((_,i)=>i),folds=Array.from({length:k},()=>[]);idx.forEach(i=>folds[i%k].push(i));let ok=0,n=0;
  for(const f of folds){const tr=idx.filter(i=>!f.includes(i)),ytr=tr.map(i=>y[i]);if(!ytr.includes(0)||!ytr.includes(1))continue;
    const m=fitPipeline(tr.map(i=>X[i]),ytr,nComp,shrink);for(const i of f){const d=ldaDecision(cspFeatures(X[i],m.W),m.w,m.b);if((d>0?1:0)===y[i])ok++;n++;}}
  return n?ok/n:NaN;
}
/* ---------- participants, modes, honest statistics ---------- */
const LOGF=[0];for(let i=1;i<=3000;i++)LOGF[i]=LOGF[i-1]+Math.log(i);
function binomTail(k,n){let s=0;for(let i=k;i<=n;i++)s+=Math.exp(LOGF[n]-LOGF[i]-LOGF[n-i]-n*Math.LN2);return Math.min(1,s);}   // P(X >= k), p = 0.5
function needAcc(n){for(let k=0;k<=n;k++)if(binomTail(k,n)<=0.05)return Math.ceil(k/n*100);return 100;}
const fmtP=p=>p<0.0001?"<0.0001":p.toFixed(4);
const pct=v=>(v*100).toFixed(1)+"%";
const subjList=()=>[...new Set(RUNS.map(r=>r.subj))];
function fillTarget(){const sel=$("target"),old=sel.value,l=subjList();sel.innerHTML=l.map(x=>`<option>${x}</option>`).join("");sel.value=l.includes(old)?old:(l.includes("S"+S)?"S"+S:l[l.length-1]);updateModeUI();}
function updateModeUI(){const m=$("mode").value;$("lblTarget").style.display=m==="cross"?"none":"";$("lblK").style.display=m==="calib"?"":"none";$("lblW").style.display=m==="calib"?"":"none";$("modeHelp").textContent=L()["help_"+m];}
$("mode").onchange=updateModeUI;
const runIdx=r=>SELCH.map(n=>r.channels.findIndex(c=>normCh(c)===n));
function epochsSubj(subj,sos){ // all trials of one participant, in recording order
  const o={X:[],y:[],ev:[],run:[]};
  RUNS.filter(r=>r.subj===subj).forEach(r=>{const ix=runIdx(r);if(ix.includes(-1))return;const e=epochsFrom(r,ix,sos);e.X.forEach((x,i)=>{o.X.push(x);o.y.push(e.y[i]);o.ev.push(e.ev[i]);o.run.push(r);});});
  return o;
}
const cat=(...a)=>({X:a.flatMap(e=>e.X),y:a.flatMap(e=>e.y)});
function evalOn(m,X,y){const conf=[[0,0],[0,0]];let ok=0;X.forEach((e,i)=>{const d=ldaDecision(cspFeatures(e,m.W),m.w,m.b),p=d>0?1:0;conf[y[i]][p]++;if(p===y[i])ok++;});
  const r0=conf[0][0]/Math.max(1,conf[0][0]+conf[0][1]),r1=conf[1][1]/Math.max(1,conf[1][0]+conf[1][1]);
  return {acc:ok/X.length,ba:(r0+r1)/2,conf,n:X.length,k:ok,p:binomTail(ok,X.length)};}
const hasBoth=y=>y.includes(0)&&y.includes(1);
function cfgFromUI(){return {band:$("band").value,nComp:+$("ncomp").value,shrink:+$("shrink").value};}
const fitCfg=(tr,cfg)=>fitPipeline(tr.X,tr.y,cfg.nComp,cfg.shrink);

/* Auto-selection: score every setting by cross-validation INSIDE the training trials only. The test trials are not touched. */
function autoSelect(trialsFor){ // trialsFor(band) -> training {X,y}
  let best=null;
  for(const band of ["exp","mu","mubeta"]){const tr=trialsFor(band);if(tr.X.length<8||!hasBoth(tr.y))continue;
    const n=SELCH.length,comps=[];for(let k=2;k<n;k+=2)comps.push(k);comps.push(n);
    for(const nComp of [...new Set(comps)])for(const shrink of [0,0.1,0.3,0.6]){const cv=crossVal(tr.X,tr.y,nComp,shrink);if(!best||cv>best.cv)best={band,nComp,shrink,cv};}}
  return best;
}
function chanCheck(){if(SELCH.length<2||RUNS.some(r=>runIdx(r).includes(-1))){$("trainMsg").textContent=L().needTrials;return false;}return true;}
function replayModel(run,model,sos,trainSet){
  const ix=runIdx(run);
  userP.load({signal:ix.map(c=>run.signal[c]),channels:ix.map(c=>run.channels[c]),events:run.events,n:run.n,name:run.subj+" · "+run.name,real:run.kind==="embedded"},{W:model.W,w:model.w,b:model.b,sosBeta:sos},{isTraining:trainSet?(e=>trainSet.has(e)):null});
}
const resRow=(a,b)=>`<tr><td>${a}</td><td>${b}</td></tr>`;
function chanceLine(n){return `<p class="notice warn">${L().r_chance(n,needAcc(n))}<br>${L().r_noise(n)}<br>${L().r_ctx}</p>`;}
function confTable(c){return `<table class="cm"><tr><th></th><th>T1</th><th>T2</th></tr><tr><th>T1</th><td>${c[0][0]}</td><td>${c[0][1]}</td></tr><tr><th>T2</th><td>${c[1][0]}</td><td>${c[1][1]}</td></tr></table>`;}
function logRow(o){LOG.push(o);$("logTab").innerHTML=`<table><tr><th>#</th><th>mode</th><th>test on</th><th>band</th><th>CSP</th><th>shrink</th><th>train/test</th><th>test acc</th><th>p vs guessing</th></tr>`+LOG.map((r,i)=>`<tr><td>${i+1}</td><td>${r.mode}</td><td>${r.data}</td><td>${r.band}</td><td>${r.nComp}</td><td>${r.shrink}</td><td>${r.ntr}/${r.nte}</td><td>${pct(r.acc)}</td><td>${fmtP(r.p)}</td></tr>`).join("")+`</table>`;}
const bandName=b=>b==="exp"?"13-30*":BAND_HZ[b].join("-");

$("trainBtn").onclick=()=>{
  const t=L(),msg=$("trainMsg");msg.textContent="";if(!RUNS.length){msg.textContent=t.nodata;return;}if(!chanCheck())return;
  const mode=$("mode").value,target=$("target").value;let cfg=cfgFromUI(),extra="";
  $("resCard").style.display="";$("logCard").style.display="";
  const out=$("results");
  try{
  if(mode==="within"){
    const runs=RUNS.filter(r=>r.subj===target);if(!runs.length){msg.textContent=t.needTarget;return;}
    const split=band=>{const sos=sosFor(band),eps=runs.map(r=>epochsFrom(r,runIdx(r),sos));
      if(runs.length>=2){const trs=eps.slice(0,-1);return {tr:cat(...trs),te:eps[eps.length-1],testRun:runs[runs.length-1],flag:null,sos};}
      const e=eps[0],n=Math.round(e.X.length*0.6),set=new Set(e.ev.slice(0,n));
      return {tr:{X:e.X.slice(0,n),y:e.y.slice(0,n)},te:{X:e.X.slice(n),y:e.y.slice(n),ev:e.ev.slice(n)},testRun:runs[0],flag:set,sos};};
    if($("auto").checked){const b=autoSelect(band=>split(band).tr);if(b){cfg={band:b.band,nComp:b.nComp,shrink:b.shrink};$("band").value=b.band;setComp();$("ncomp").value=String(b.nComp);$("shrink").value=String(b.shrink);extra=t.auto_msg(bandName(b.band),b.nComp,b.shrink);}}
    const sp=split(cfg.band);if(sp.tr.X.length+sp.te.X.length<8||!hasBoth(sp.tr.y)||sp.te.X.length<1){msg.textContent=t.needTrials;return;}
    const m=fitCfg(sp.tr,cfg),r=evalOn(m,sp.te.X,sp.te.y),cv=crossVal(sp.tr.X,sp.tr.y,cfg.nComp,cfg.shrink);
    const maj=Math.max(sp.tr.y.filter(v=>v===0).length,sp.tr.y.filter(v=>v===1).length)/sp.tr.y.length;
    const majTest=sp.te.y.filter(v=>v===(sp.tr.y.filter(q=>q===0).length>=sp.tr.y.filter(q=>q===1).length?0:1)).length/sp.te.y.length;
    out.innerHTML=`<p class="mute">${t.r_mode}: ${t.m_within} · ${target}</p>${extra?`<p class="notice">${extra}</p>`:""}<table>`+resRow(t.r_train,sp.tr.X.length)+resRow(t.r_test,sp.te.X.length)+resRow(t.r_cv,pct(cv))+resRow(`<b>${t.r_acc}</b>`,`<b class="${r.p<0.05?"ok":"warn"}" style="font-size:20px">${pct(r.acc)}</b>`)+resRow(t.r_base,pct(majTest))+resRow(t.r_pbin,fmtP(r.p))+`</table><div class="mute" style="margin-top:8px">${t.r_conf}</div>${confTable(r.conf)}${chanceLine(r.n)}`;
    logRow({mode:"within",data:target+" "+sp.testRun.name,band:bandName(cfg.band),nComp:cfg.nComp,shrink:cfg.shrink,ntr:sp.tr.X.length,nte:r.n,acc:r.acc,p:r.p});
    replayModel(sp.testRun,m,sp.sos,sp.flag);
  }
  else if(mode==="cross"){
    const subs=subjList();if(subs.length<3){out.innerHTML=`<p class="notice warn">${t.r_needcross}</p>`;return;}
    const sos=sosFor(cfg.band),E={};subs.forEach(s=>E[s]=epochsSubj(s,sos));
    const rows=[];let tk=0,tn=0,models={};
    for(const s of subs){const te=E[s];if(te.X.length<2)continue;const tr=cat(...subs.filter(x=>x!==s&&E[x].X.length).map(x=>E[x]));if(!hasBoth(tr.y))continue;
      const m=fitCfg(tr,cfg),r=evalOn(m,te.X,te.y);models[s]=m;rows.push({s,...r});tk+=r.k;tn+=r.n;}
    const bas=rows.map(r=>r.ba),mean=bas.reduce((a,b)=>a+b,0)/bas.length,sd=Math.sqrt(bas.reduce((a,b)=>a+(b-mean)**2,0)/bas.length),med=[...bas].sort((a,b)=>a-b)[Math.floor(bas.length/2)];
    const above=rows.filter(r=>r.ba>0.5).length,eq=rows.filter(r=>r.ba===0.5).length,below=rows.length-above-eq,pp=binomTail(tk,tn);
    out.innerHTML=`<p class="mute">${t.r_mode}: ${t.m_cross} · ${rows.length} ${t.r_part}</p><table>`+resRow(`<b>${t.r_mean}</b>`,`<b class="${mean>0.5?"ok":"warn"}" style="font-size:20px">${pct(mean)} ± ${pct(sd)}</b>`)+resRow("Median",pct(med))+resRow(t.r_pooled,`${pct(tk/tn)} (${tk}/${tn})`)+resRow(t.r_pbin+" (pooled)",fmtP(pp))+resRow(t.r_abv,`${above} / ${eq} / ${below}`)+`</table><div class="mute" style="margin-top:8px">${t.r_cross_h}</div><table><tr><th>${t.r_part}</th><th>${t.r_n}</th><th>${t.r_acc}</th><th>${t.r_ba}</th><th>${t.r_p}</th></tr>`+rows.map(r=>`<tr><td>${r.s}</td><td>${r.n}</td><td>${pct(r.acc)}</td><td>${pct(r.ba)}</td><td>${fmtP(r.p)}</td></tr>`).join("")+`</table>${chanceLine(Math.round(tn/rows.length))}<p class="mute">Reference: Exp 13 of the project (30 participants, same idea, GroupKFold): 60.57% balanced accuracy, SD 12.2%.</p>`;
    logRow({mode:"cross",data:rows.length+" participants",band:bandName(cfg.band),nComp:cfg.nComp,shrink:cfg.shrink,ntr:"others",nte:tn,acc:tk/tn,p:pp});
    const tgt=subs.includes(target)?target:rows[0].s,rr=RUNS.filter(r=>r.subj===tgt);replayModel(rr[rr.length-1],models[tgt]||Object.values(models)[0],sos,null);
  }
  else{ // calibration
    const K=+$("kcal").value,w=+$("calw").value,others=subjList().filter(s=>s!==target);
    if($("auto").checked){const b=autoSelect(band=>{const sos=sosFor(band),e=epochsSubj(target,sos),cal={X:e.X.slice(0,K),y:e.y.slice(0,K)},oth=others.map(s=>epochsSubj(s,sos));return cat(cal,...oth);});
      if(b){cfg={band:b.band,nComp:b.nComp,shrink:b.shrink};$("band").value=b.band;setComp();$("ncomp").value=String(b.nComp);$("shrink").value=String(b.shrink);extra=t.auto_msg(bandName(b.band),b.nComp,b.shrink);}}
    const sos=sosFor(cfg.band),T_=epochsSubj(target,sos);if(!T_.X.length){msg.textContent=t.needTarget;return;}
    if(T_.X.length-K<4){out.innerHTML=`<p class="notice warn">${t.c_few} (${T_.X.length})</p>`;return;}
    const cal={X:T_.X.slice(0,K),y:T_.y.slice(0,K)},te={X:T_.X.slice(K),y:T_.y.slice(K)},oth=cat(...others.map(s=>epochsSubj(s,sos)));
    const rows=[],models={};
    if(oth.X.length&&hasBoth(oth.y)){models.A=fitCfg(oth,cfg);}
    if(hasBoth(cal.y)){models.B=fitCfg(cal,cfg);}
    if(oth.X.length&&hasBoth(oth.y)){const rep=Array(w).fill(cal);models.C=fitCfg(cat(oth,...rep),cfg);}
    const res={};for(const k of ["A","B","C"])res[k]=models[k]?evalOn(models[k],te.X,te.y):null;
    const line=(k,label)=>res[k]?`<tr><td>${label}</td><td><b>${pct(res[k].acc)}</b> (${res[k].k}/${res[k].n})</td><td>${fmtP(res[k].p)}</td></tr>`:`<tr><td>${label}</td><td colspan="2" class="mute">${t.c_none}</td></tr>`;
    const majTest=Math.max(te.y.filter(v=>v===0).length,te.y.filter(v=>v===1).length)/te.y.length;
    out.innerHTML=`<p class="mute">${t.r_mode}: ${t.m_calib} · ${target} · K=${K}, weight ${w}</p>${extra?`<p class="notice">${extra}</p>`:""}<table><tr><th></th><th>${t.r_acc}</th><th>${t.r_pbin}</th></tr>`+line("A",t.c_a)+line("B",t.c_b)+line("C",t.c_c)+`</table><p class="mute">${t.c_test(te.X.length,K)} ${t.r_base}: ${pct(majTest)}.</p>${chanceLine(te.X.length)}`;
    for(const k of ["A","B","C"])if(res[k])logRow({mode:"calib "+k,data:target,band:bandName(cfg.band),nComp:cfg.nComp,shrink:cfg.shrink,ntr:k==="A"?oth.X.length:(k==="B"?K:oth.X.length+K*w),nte:te.X.length,acc:res[k].acc,p:res[k].p});
    const rm=models.C||models.B;if(rm){const calSet=new Set(T_.ev.slice(0,K));const counts=new Map();T_.ev.slice(K).forEach((e,i)=>{const r=T_.run[K+i];counts.set(r,(counts.get(r)||0)+1);});
      const best=[...counts.entries()].sort((a,b)=>b[1]-a[1])[0][0];replayModel(best,rm,sos,calSet);}
  }
  }catch(e){msg.textContent="Error: "+e.message;console.error(e);}
};
/* example pack: real PhysioNet runs for participants S1-S10, loaded only when asked */
$("loadPack").onclick=()=>{
  const t=L(),msg=$("trainMsg");msg.textContent=t.pk_loading;
  const done=()=>{const P=window.NB_PACK,runs=[];
    for(const s of P.subjects)for(const r of s.runs){const b=atob(r.data),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);const dv=new DataView(u.buffer),n=r.n,sig=P.channels.map((_,c)=>{const a=new Float64Array(n);for(let i=0;i<n;i++)a[i]=dv.getInt16(2*(c*n+i),true)/P.scale;return a;});
      runs.push({subj:s.id,name:`${s.id} run ${r.run}`,kind:"embedded",channels:P.channels.slice(),signal:sig,events:r.events.map(e=>({s:e[0],label:e[1],dur:0})),n,real:true});}
    RUNS=[...runs,...runsFromEmbedded()];onRuns();msg.textContent="";};
  if(window.NB_PACK){done();return;}
  const sc=document.createElement("script");sc.src="eeg_example_pack.js";sc.onload=done;sc.onerror=()=>{msg.textContent=t.pk_fail;};document.head.appendChild(sc);
};

/* ============================================================ DEMO page: pretrained model */
function startDemo(){
  const ds={signal:D.signal.map(a=>Float64Array.from(a)),channels:D.channels,events:D.events.map(e=>({s:e.s,label:e.label,dur:e.dur})),n:D.n_samples,name:`PhysioNet S${S}, run ${D.replay_run} (C3, Cz, C4, 160 Hz)`,real:true};
  demoP.load(ds,{W:D.csp_W,w:D.lda_w,b:D.lda_b,sosBeta:D.sos_beta});
  // self-check against Python
  const fb=D.signal.map(ch=>{const c=new Cascade(D.sos_beta);return Float64Array.from(ch,v=>c.step(v));});
  const ev=D.events.filter(e=>e.label!=="T0"&&e.s+WS+WL<=D.n_samples);let match=0,maxd=0;
  ev.forEach((e,i)=>{const f=cspFeatures(fb.map(a=>a.subarray(e.s+WS,e.s+WS+WL)),D.csp_W),d=ldaDecision(f,D.lda_w,D.lda_b),rf=D.reference.features[i],rd=D.reference.decision[i];
    if(rf){for(let j=0;j<f.length;j++)maxd=Math.max(maxd,Math.abs(f[j]-rf[j]));if((d>0)===(rd>0))match++;}});
  window.NB_CHK=[match,ev.length,maxd];
}
/* ============================================================ BRAIN MESSAGE (v5) */
const MSGD=window.NB_MSG;
function binomMaj(p,r){let s=0;const c=(n,k)=>{let v=1;for(let i=1;i<=k;i++)v=v*(n-k+i)/i;return v;};for(let k=Math.floor(r/2)+1;k<=r;k++)s+=c(r,k)*Math.pow(p,k)*Math.pow(1-p,r-k);return s;}
const accOf=o=>o.y.reduce((a,v,i)=>a+(v===o.p[i]?1:0),0)/o.y.length;
function msgBits(){const w=$("mWhat").value;if(w==="word"){return "HI".split("").flatMap(ch=>(ch.charCodeAt(0)-65).toString(2).padStart(5,"0").split("").map(Number));}return (+w).toString(2).padStart(2,"0").split("").map(Number);}
function bitsToText(b){const w=$("mWhat").value;if(w==="word"){let t="";for(let i=0;i<b.length;i+=5){const v=parseInt(b.slice(i,i+5).join(""),2);t+=v<26?String.fromCharCode(65+v):"?";}return t;}return L().m_ph[parseInt(b.join(""),2)];}
function fillMsgControls(){
  const t=L(),pp=$("mPerson"),old=pp.value;pp.innerHTML=Object.keys(MSGD.people).map(k=>`<option>${k}</option>`).join("");if(old)pp.value=old;
  const w=$("mWhat"),ow=w.value;w.innerHTML=t.m_ph.map((x,i)=>`<option value="${i}">${t.m_phopt(x)}</option>`).join("")+`<option value="word">${t.m_wordopt}</option>`;if(ow)w.value=ow;
}
function sendMsg(){
  const t=L(),d=MSGD.people[$("mPerson").value][$("mModel").value],R=+$("mRep").value,bits=msgBits();
  const pool=[[],[]];d.y.forEach((y,i)=>pool[y].push(d.p[i]));
  const pick=c=>pool[c][Math.floor(Math.random()*pool[c].length)];
  const vote=o=>o.reduce((a,x)=>a+x,0)*2>o.length?1:0;
  let rx=[],rows="";
  bits.forEach((b,i)=>{const outs=[];for(let k=0;k<R;k++)outs.push(pick(b));const v=vote(outs);rx.push(v);
    rows+=`<tr><td>${i+1}</td><td>${b===0?"L (0)":"R (1)"}</td><td>${outs.join(" ")}</td><td>${v}</td><td class="${v===b?"ok":"warn"}">${v===b?t.m_ok:t.m_bad}</td></tr>`;});
  const err=rx.filter((v,i)=>v!==bits[i]).length;
  $("mOut").innerHTML=`<p><b>${t.m_sent}:</b> <code>${bits.join("")}</code> &rarr; <b>${bitsToText(bits)}</b><br><b>${t.m_rx}:</b> <code>${rx.join("")}</code> &rarr; <b style="font-size:1.3em">${bitsToText(rx)}</b><br>${t.m_ber(err,bits.length)}</p><div style="overflow:auto"><table><tr><th>${t.m_bit}</th><th>L/R</th><th>${t.m_trials}</th><th>${t.m_vote}</th><th></th></tr>${rows}</table></div>`;
  const pa=accOf(d);let ok=0;const N=2000;for(let n=0;n<N;n++){const c=n%2;const outs=[];for(let k=0;k<R;k++)outs.push(pick(c));if(vote(outs)===c)ok++;}
  $("mStats").innerHTML=`<p>${t.m_pool((pa*100).toFixed(1),d.y.length)}</p><p>${t.m_res(R,(ok/N*100).toFixed(1))}</p><p>${t.m_sim(R,(binomMaj(pa,R)*100).toFixed(1))}</p>`;
}
function renderCal(){
  const t=L(),P=Object.entries(MSGD.people);let so=0,sc=0;
  const cnt=o=>o.y.filter((y,i)=>y===o.p[i]).length;
  let h=`<tr>${t.mc_head.map(x=>`<th>${x}</th>`).join("")}</tr>`;
  P.forEach(([k,v])=>{const a=accOf(v.own),b=accOf(v.cross);so+=a;sc+=b;h+=`<tr${k==="S29"?' style="outline:1px solid var(--warn)"':""}><td>${k}${k==="S29"?" *":""}</td><td>${(a*100).toFixed(1)}% (${cnt(v.own)}/${v.own.y.length})</td><td>${(b*100).toFixed(1)}% (${cnt(v.cross)}/${v.cross.y.length})</td></tr>`;});
  const oa=(so/P.length*100).toFixed(1),ca=(sc/P.length*100).toFixed(1);
  h+=`<tr><td><b>${t.mc_mean}</b></td><td><b>${oa}%</b></td><td><b>${ca}%</b></td></tr>`;
  $("mCal").innerHTML=h;$("mCalNote").innerHTML=t.mc_note(oa,ca,(accOf(MSGD.people.S29.own)*100).toFixed(1));
}
function renderMsg(){fillMsgControls();renderCal();$("mOut").innerHTML="";$("mStats").innerHTML="";}
$("mSend").onclick=sendMsg;["mPerson","mModel","mWhat","mRep"].forEach(i=>$(i).onchange=()=>{$("mOut").innerHTML="";$("mStats").innerHTML="";});


function animHome(){
  const ar=lang==="ar",g=id=>document.getElementById(id);
  const st=[[17,"",ar?"تجربة":"experiments"],[160," Hz",ar?"معدل أخذ العينات":"sampling rate"],[3,"",ar?"قنوات EEG (C3, Cz, C4)":"EEG channels (C3, Cz, C4)"],[10,"",ar?"أشخاص في التجربة":"people in the experiment"]];
  g("hStats").innerHTML=st.map((x,i)=>`<div class="stat rv"><b data-n="${x[0]}" data-s="${x[1]}">0${x[1]}</b><span>${x[2]}</span></div>`).join("");
  const els=document.querySelectorAll("#p-home .tile,#p-home .faq details,#p-home .stat,#p-home .card");
  els.forEach((e,i)=>{e.classList.add("rv");e.style.transitionDelay=(Math.min(i%8,7)*60)+"ms";});
  const count=b=>{const n=+b.dataset.n,sfx=b.dataset.s;const t0=performance.now();const f=t=>{const p=Math.max(0,Math.min(1,(t-t0)/900));b.textContent=Math.round(n*p)+sfx;if(p<1)requestAnimationFrame(f);};requestAnimationFrame(f);setTimeout(()=>{b.textContent=n+sfx;},1300);};
  if(!("IntersectionObserver" in window)){els.forEach(e=>e.classList.add("in"));document.querySelectorAll("#hStats b").forEach(b=>b.textContent=b.dataset.n+b.dataset.s);return;}
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");const b=e.target.querySelector("b[data-n]");if(b)count(b);io.unobserve(e.target);}}),{threshold:.15});setTimeout(()=>{els.forEach(e=>{e.classList.add("in");});document.querySelectorAll("#hStats b[data-n]").forEach(b=>{if(b.textContent.replace(/\D/g,"")!==String(b.dataset.n).replace(/\D/g,""))b.textContent=b.dataset.n+b.dataset.s;});},2500);
  els.forEach(e=>io.observe(e));
}
function renderHome2(){
  const ar=lang==="ar",$$=id=>document.getElementById(id);
  const chips=ar?["تسجيلات EEG حقيقية","بيشتغل في متصفحك","بياناتك مبتخرجش من جهازك"]:["Real EEG recordings","Runs in your browser","Your data stays on your device"];
  $$("hChips").innerHTML=chips.map(c=>`<span>${c}</span>`).join("");
  $$("hExploreT").textContent=ar?"ابدأ من هنا":"Start exploring";
  const tiles=[
   ["demo","01",ar?"العرض المباشر":"Live demo",ar?"شوف خط المعالجة شغال على تسجيل حقيقي خطوة بخطوة.":"Watch the pipeline run on a real recording, step by step."],
   ["data","02",ar?"بياناتك":"Your data",ar?"حمّل ملف EEG بتاعك ودرّب النموذج وشوف النتيجة.":"Load your own EEG file, train the model and see the result."],
   ["msg","03",ar?"رسالة بالمخ (عرض)":"Brain message (demo)",ar?"إزاي اختيارين (يسار/يمين) ممكن يشكّلوا رسالة قصيرة.":"How two choices (left / right) can spell a short message."],
   ["db","04",ar?"التسجيلات":"Recordings",ar?"قاعدة التسجيلات والنتايج المحفوظة.":"The recordings database and saved results."],
   ["exp","05",ar?"التجارب":"Experiments",ar?"التجارب والنتايج بما فيها الضعيفة، بصراحة.":"The experiments and results, including the weak ones, honestly."]
  ];
  $$("hExplore").innerHTML=tiles.map(t=>`<a class="tile" href="#/${t[0]}"><div class="ic">${t[1]}</div><b>${t[2]}</b><p>${t[3]}</p><em>${ar?"افتح \u2190":"Open \u2192"}</em></a>`).join("");
  $$("hFaqT").textContent=ar?"أسئلة شائعة":"Frequently asked questions";
  const q=ar?[
   ["هل المشروع بيقرا الأفكار؟","لا. بيصنّف حاجة واحدة بس: تخيل حركة القبضة اليسرى مقابل اليمنى، من بيانات EEG عامة."],
   ["البيانات جاية منين؟","من قاعدة PhysioNet EEG Motor Movement/Imagery العامة. كل رقم بيظهر ليها جاي من التسجيل نفسه."],
   ["هل بياناتي بتتبعت لسيرفر؟","لا. أي ملف بتحمّله بيتعالج في متصفحك وبيفضل على جهازك."],
   ["إيه دقة النموذج؟","بتختلف من شخص لشخص، والنتايج الضعيفة بتتعرض زي القوية. شوف التجارب والحدود."],
   ["هل محتاج جهاز EEG؟","لا للعرض الحالي لأنه شغال على تسجيلات حقيقية. الجهاز خطوة مستقبلية."]
  ]:[
   ["Does it read thoughts?","No. It classifies one thing only: imagined left fist vs imagined right fist, from public EEG data."],
   ["Where does the data come from?","From the public PhysioNet EEG Motor Movement/Imagery dataset. Every number shown for it comes from that recording."],
   ["Is my data sent to a server?","No. Any file you load is processed in your browser and stays on your device."],
   ["How accurate is the model?","It varies from person to person, and weak results are shown as plainly as strong ones. See Experiments and Limits."],
   ["Do I need an EEG device?","Not for the current demo, which runs on real recordings. A device is future work."]
  ];
  $$("hFaq").innerHTML=q.map(x=>`<details><summary>${x[0]}</summary><p>${x[1]}</p></details>`).join("");
}
function applyLang(){
  fillI18n();document.querySelectorAll("#p-lamp [data-en]").forEach(e=>{if(e.hasAttribute("data-html"))e.innerHTML=e.getAttribute("data-"+lang);else e.textContent=e.getAttribute("data-"+lang)});renderHome2();renderStatic();setTimeout(animHome,30);renderMsg();
  $("demoBanner").innerHTML=L().demoBanner;$("demoStats").textContent=L().stats(D.stats);$("selfcheck").textContent=L().chk(...window.NB_CHK);
  demoP.q("play").textContent=L().playb;userP.q("play").textContent=L().playb;
  fillI18n.call(null);
  // player static labels live inside the players
  [demoP,userP,dbP].forEach(p=>{p.root.querySelectorAll("[data-i]").forEach(el=>{const v=L()[el.dataset.i];if(typeof v==="string")el.textContent=v;});p.refresh();});
  updateModeUI();renderDB();
}
$("lang").onclick=()=>{lang=lang==="ar"?"en":"ar";applyLang();};
window.addEventListener("hashchange",route);window.addEventListener("resize",()=>{demoP.refresh();userP.refresh();});
function loop(now){demoP.tick(now);userP.tick(now);dbP.tick(now);requestAnimationFrame(loop);}

/* ============================================================ RECORDINGS DATABASE (IndexedDB, this browser only) */
const IDB={db:null,
  open(){return new Promise((res,rej)=>{if(this.db)return res(this.db);const q=indexedDB.open("neurobridge",1);
    q.onupgradeneeded=()=>{const d=q.result;d.createObjectStore("recordings",{keyPath:"id",autoIncrement:true});d.createObjectStore("results",{keyPath:"id",autoIncrement:true});};
    q.onsuccess=()=>{this.db=q.result;res(this.db);};q.onerror=()=>rej(q.error);});},
  async tx(store,mode,fn){const d=await this.open();return new Promise((res,rej)=>{const t=d.transaction(store,mode),s=t.objectStore(store);const r=fn(s);t.oncomplete=()=>res(r&&r.result);t.onerror=()=>rej(t.error);});},
  put(store,obj){return this.tx(store,"readwrite",s=>s.put(obj));},
  all(store){return this.tx(store,"readonly",s=>s.getAll());},
  del(store,id){return this.tx(store,"readwrite",s=>s.delete(id));},
  clear(store){return this.tx(store,"readwrite",s=>s.clear());}
};
let DBREC=[],DBRES=[],dbSel=new Set();
const dbP=new Player($("dbPlayer"));
const fmtDate=ms=>new Date(ms).toLocaleString(lang==="ar"?"ar-EG":"en-GB");
const recToRun=r=>({name:r.name,subj:r.subj||"?",kind:"saved",channels:r.channels.slice(),signal:r.signal.map(a=>Float64Array.from(a)),events:r.events.map(e=>({...e})),n:r.n,real:r.source==="example"});
async function saveRuns(){
  const t=L(),msg=$("trainMsg");if(!RUNS.length){msg.textContent=t.nodata;return;}let k=0;
  for(const r of RUNS){if(r.dbId)continue;const id=await IDB.put("recordings",{name:r.name,subj:r.subj,source:r.kind==="embedded"?"example":r.kind,created:Date.now(),channels:r.channels.slice(),n:r.n,events:r.events.map(e=>({s:e.s,label:e.label,dur:e.dur||0})),signal:r.signal.map(a=>Float32Array.from(a)),notes:""});r.dbId=id;k++;}
  msg.textContent=t.db_saved(k);await refreshDB();
}
$("saveRuns").onclick=()=>saveRuns().catch(e=>{$("trainMsg").textContent="Error: "+e.message;});
$("saveRes").onclick=async()=>{const t=L();await IDB.put("results",{created:Date.now(),mode:$("mode").value,settings:cfgFromUI(),target:$("target").value,html:$("results").innerHTML,log:LOG.slice(-6)});$("trainMsg").textContent=t.db_savedres;await refreshDB();};

async function refreshDB(){try{DBREC=await IDB.all("recordings");DBRES=await IDB.all("results");}catch(e){DBREC=[];DBRES=[];$("dbStorage").textContent="IndexedDB: "+e.message;}renderDB();}
function renderDB(){
  const t=L();
  if(!DBREC.length)$("dbList").innerHTML=`<p class="mute">${t.db_empty}</p>`;
  else $("dbList").innerHTML=`<table><tr><th></th><th>${t.db_name}</th><th>${t.r_part}</th><th>${t.db_src}</th><th>${t.db_dur}</th><th>${t.ch}</th><th>${t.trials}</th><th>${t.db_date}</th><th></th></tr>`+DBREC.map(r=>{const nt=r.events.filter(e=>e.label==="T1"||e.label==="T2").length;
    return `<tr><td><input type="checkbox" data-sel="${r.id}" ${dbSel.has(r.id)?"checked":""}></td><td><input type="text" data-ren="${r.id}" value="${r.name.replace(/"/g,"&quot;")}" style="width:190px;padding:3px 6px"></td><td>${r.subj||""}</td><td>${r.source}</td><td>${(r.n/FS).toFixed(0)} s</td><td>${r.channels.length}</td><td>${nt}</td><td>${fmtDate(r.created)}</td>
    <td style="white-space:nowrap"><button data-act="replay" data-id="${r.id}">${t.db_replay}</button> <button data-act="use" data-id="${r.id}">${t.db_use}</button> <button data-act="json" data-id="${r.id}">JSON</button> <button data-act="csv" data-id="${r.id}">CSV</button> <button data-act="del" data-id="${r.id}">${t.db_del}</button></td></tr>`;}).join("")+`</table>`;
  $("dbList").querySelectorAll("[data-sel]").forEach(c=>c.onchange=()=>{c.checked?dbSel.add(+c.dataset.sel):dbSel.delete(+c.dataset.sel);});
  $("dbList").querySelectorAll("[data-ren]").forEach(i=>i.onchange=async()=>{const r=DBREC.find(x=>x.id===+i.dataset.ren);r.name=i.value.trim()||r.name;await IDB.put("recordings",r);});
  $("dbList").querySelectorAll("[data-act]").forEach(b=>b.onclick=()=>dbAction(b.dataset.act,+b.dataset.id));
  $("dbResults").innerHTML=DBRES.length?DBRES.map(r=>`<details style="margin:6px 0"><summary>${fmtDate(r.created)} · ${r.mode} · ${r.target||""} <button data-rdel="${r.id}" style="margin-inline-start:10px">${t.db_del}</button></summary><div>${r.html}</div></details>`).join(""):`<p class="mute">${t.db_nores}</p>`;
  $("dbResults").querySelectorAll("[data-rdel]").forEach(b=>b.onclick=async e=>{e.preventDefault();await IDB.del("results",+b.dataset.rdel);await refreshDB();});
  if(navigator.storage&&navigator.storage.estimate)navigator.storage.estimate().then(e=>{$("dbStorage").textContent=`${t.db_stor}: ${(e.usage/1048576).toFixed(1)} MB / ${(e.quota/1048576).toFixed(0)} MB. ${DBREC.length} ${t.db_recs}, ${DBRES.length} ${t.db_ress}.`;});
}
function download(name,type,text){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();}
function recCSV(r){const lab=new Array(r.n).fill("");r.events.forEach(e=>{if(e.s<r.n)lab[e.s]=e.label;});let s="time,"+r.channels.join(",")+",label\n";for(let i=0;i<r.n;i++)s+=(i/FS).toFixed(4)+","+r.signal.map(c=>c[i].toFixed(2)).join(",")+","+lab[i]+"\n";return s;}
const recJSON=r=>({name:r.name,subj:r.subj,source:r.source,created:r.created,fs:FS,channels:r.channels,n:r.n,events:r.events,notes:r.notes||"",signal:r.signal.map(a=>Array.from(a,v=>Math.round(v*100)/100))});
async function dbAction(act,id){
  const r=DBREC.find(x=>x.id===id);if(!r)return;
  if(act==="del"){await IDB.del("recordings",id);dbSel.delete(id);await refreshDB();}
  else if(act==="json")download(r.name.replace(/\W+/g,"_")+".json","application/json",JSON.stringify({format:"neurobridge-db-v1",recordings:[recJSON(r)],results:[]}));
  else if(act==="csv")download(r.name.replace(/\W+/g,"_")+".csv","text/csv",recCSV(r));
  else if(act==="use"){const run=recToRun(r);run.dbId=r.id;RUNS=RUNS.filter(x=>x.dbId!==r.id);RUNS.push(run);onRuns();location.hash="#/data";}
  else if(act==="replay"){const run=recToRun(r);dbP.load({signal:run.signal,channels:run.channels,events:run.events,n:run.n,name:run.name+" (saved recording)",real:run.real},null);$("dbPlayerBox").style.display="";}
}
$("dbExport").onclick=()=>download("neurobridge_database.json","application/json",JSON.stringify({format:"neurobridge-db-v1",recordings:DBREC.map(recJSON),results:DBRES}));
$("dbResCsv").onclick=()=>{let s="mode,test_on,band,csp,shrink,train,test,accuracy,p_vs_guessing\n";LOG.forEach(r=>{s+=[r.mode,r.data,r.band,r.nComp,r.shrink,r.ntr,r.nte,r.acc.toFixed(4),r.p.toFixed(5)].join(",").replace(/\n/g," ")+"\n";});download("neurobridge_experiment_log.csv","text/csv",s);};
$("dbImportBtn").onclick=()=>$("dbImport").click();
$("dbImport").onchange=async e=>{try{const j=JSON.parse(await e.target.files[0].text());if(j.format!=="neurobridge-db-v1")throw new Error("not a NeuroBridge export");
  for(const r of j.recordings)await IDB.put("recordings",{name:r.name,subj:r.subj,source:r.source||"import",created:r.created||Date.now(),channels:r.channels,n:r.n,events:r.events||[],signal:r.signal.map(a=>Float32Array.from(a)),notes:r.notes||""});
  for(const r of (j.results||[])){delete r.id;await IDB.put("results",r);}await refreshDB();$("dbMsg").textContent=L().db_imported(j.recordings.length);}catch(err){$("dbMsg").textContent="Import error: "+err.message;}};
$("dbClear").onclick=async()=>{if(!confirm(L().db_confirm))return;await IDB.clear("recordings");await IDB.clear("results");dbSel.clear();await refreshDB();};
/* compare: average band power over the whole recording (up to 40 evenly spaced 3 s windows per channel) */
function recBands(r){return r.signal.map(ch=>{const nw=Math.max(1,Math.min(40,Math.floor((r.n-WL)/WL)+1)),acc=BANDS.map(()=>0);if(r.n<WL)return acc.map(()=>NaN);
  for(let k=0;k<nw;k++){const a=nw===1?0:Math.floor(k*(r.n-WL)/(nw-1)),bp=bandPowers(ch.subarray(a,a+WL));bp.forEach((v,i)=>acc[i]+=v/nw);}return acc.map(v=>Math.log10(Math.max(v,1e-6)));});}
$("dbCompare").onclick=()=>{
  const t=L(),sel=DBREC.filter(r=>dbSel.has(r.id));if(sel.length<2){$("dbCompareOut").innerHTML=`<p class="warn">${t.db_pick2}</p>`;return;}
  const S_=sel.map(r=>({r,b:recBands(r)})),chans=[...new Set(sel.flatMap(r=>r.channels))];
  const chOpts=chans.map(c=>`<option>${c}</option>`).join("");
  $("dbCompareOut").innerHTML=`<div class="controls"><span class="mute">${t.db_chan}</span><select id="cmpCh">${chOpts}</select></div><canvas id="cmpCv" style="height:260px"></canvas><div id="cmpTab"></div><p class="mute">${t.db_cmpnote}</p>`;
  const draw=()=>{const ch=$("cmpCh").value,cv=$("cmpCv"),rc=cv.getBoundingClientRect(),d=window.devicePixelRatio||1;cv.width=rc.width*d;cv.height=rc.height*d;const g=cv.getContext("2d");g.direction="ltr";g.setTransform(d,0,0,d,0,0);
    const W=rc.width,H=rc.height,vals=S_.map(x=>{const i=x.r.channels.indexOf(ch);return i>=0?x.b[i]:null;});let mx=-9,mn=9;vals.forEach(v=>v&&v.forEach(q=>{if(isFinite(q)){mx=Math.max(mx,q);mn=Math.min(mn,q);}}));mn=Math.min(mn,0)-.2;mx+=.3;
    const gw=(W-20)/BANDS.length,base=H-24;
    BANDS.forEach((b,bi)=>{const bw=(gw-12)/S_.length;vals.forEach((v,si)=>{if(!v||!isFinite(v[bi]))return;const h=(v[bi]-mn)/(mx-mn)*(base-10),x=10+bi*gw+si*bw;g.fillStyle=COLORS[si%8];g.fillRect(x,base-h,bw-2,h);g.fillStyle="#e6edf7";g.font="10px system-ui";g.fillText(v[bi].toFixed(1),x,base-h-2);});g.fillStyle="#8fa2c2";g.font="11px system-ui";g.fillText(b[0]+" "+b[1]+"-"+b[2],10+bi*gw,H-6);});
    $("cmpTab").innerHTML=`<table><tr><th></th><th>${ch}</th>`+BANDS.map(b=>`<th>${b[0]}</th>`).join("")+`<th>alpha/beta</th></tr>`+S_.map((x,si)=>{const i=x.r.channels.indexOf(ch),v=i>=0?x.b[i]:null;return `<tr><td><span style="color:${COLORS[si%8]}">■</span> ${x.r.name}</td><td>${x.r.subj||""}</td>`+(v?v.map(q=>`<td>${isFinite(q)?q.toFixed(2):"-"}</td>`).join("")+`<td>${(Math.pow(10,v[2]-v[3])).toFixed(2)}</td>`:`<td colspan="6" class="mute">-</td>`)+`</tr>`;}).join("")+`</table>`;};
  $("cmpCh").onchange=draw;draw();
};

/* ============================================================ animated background: drifting EEG waves + a soft neural network */
(function(){
  const cv=$("bg"),g=cv.getContext("2d");let W,H,nodes=[];const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  function size(){const d=window.devicePixelRatio||1;W=cv.width=innerWidth*d;H=cv.height=innerHeight*d;g.setTransform(d,0,0,d,0,0);W=innerWidth;H=innerHeight;
    nodes=Array.from({length:Math.min(70,Math.floor(W*H/22000))},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25}));}
  size();addEventListener("resize",size);
  function draw(ms){
    const t=ms/1000;g.clearRect(0,0,W,H);
    const day=document.body.classList.contains("day");
    const gr=g.createRadialGradient(W*.7,H*.1,0,W*.7,H*.1,Math.max(W,H));gr.addColorStop(0,day?"rgba(150,170,220,.16)":"rgba(76,60,160,.22)");gr.addColorStop(1,day?"rgba(244,247,252,0)":"rgba(7,13,26,0)");g.fillStyle=gr;g.fillRect(0,0,W,H);
    const waves=day?[[.22,.9,.5,"rgba(11,111,164,.16)",10],[.5,1.6,.9,"rgba(109,40,217,.12)",22],[.78,2.6,1.3,"rgba(161,98,7,.10)",30]]
                   :[[.22,.9,.5,"rgba(76,201,240,.16)",10],[.5,1.6,.9,"rgba(167,139,250,.14)",22],[.78,2.6,1.3,"rgba(251,191,36,.10)",30]];
    for(const [yy,f,sp,col,amp] of waves){g.strokeStyle=col;g.lineWidth=1.6;g.beginPath();
      for(let x=0;x<=W;x+=6){const y=H*yy+Math.sin(x*0.012*f+t*sp)*amp+Math.sin(x*0.031*f-t*sp*1.7)*amp*.5+Math.sin(x*0.07+t*2.3)*amp*.18;x?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();}
    for(const n of nodes){if(!reduce){n.x+=n.vx;n.y+=n.vy;if(n.x<0||n.x>W)n.vx*=-1;if(n.y<0||n.y>H)n.vy*=-1;}}
    for(let i=0;i<nodes.length;i++){const a=nodes[i];g.fillStyle=day?"rgba(90,120,170,.45)":"rgba(130,170,230,.5)";g.beginPath();g.arc(a.x,a.y,1.6,0,6.3);g.fill();
      for(let j=i+1;j<nodes.length;j++){const b=nodes[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<140){g.strokeStyle=day?`rgba(90,120,170,${.18*(1-d/140)})`:`rgba(110,150,220,${.16*(1-d/140)})`;g.lineWidth=1;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke();}}}
    if(!reduce)requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
})();

/* ============================================================ start */
startDemo();applyLang();route();requestAnimationFrame(loop);
window.NB_DEBUG={demo:demoP,user:userP,get log(){return LOG;},get model(){return lastModel;},runsFromEmbedded,parseEDF,parseCSV,fitCSP,fitLDA,cspFeatures};

/* ==================== app (moved out of index.html) ==================== */

(function(){
var D={"full_acc": 0.651, "n_full": 1215, "n_subjects": 27, "trials": [{"subject": 37, "true": 1, "pred": 0, "conf": 0.7}, {"subject": 25, "true": 0, "pred": 0, "conf": 0.71}, {"subject": 49, "true": 1, "pred": 1, "conf": 0.72}, {"subject": 13, "true": 1, "pred": 1, "conf": 0.86}, {"subject": 90, "true": 0, "pred": 1, "conf": 0.54}, {"subject": 81, "true": 0, "pred": 0, "conf": 0.6}, {"subject": 5, "true": 0, "pred": 0, "conf": 0.6}, {"subject": 29, "true": 0, "pred": 0, "conf": 0.92}, {"subject": 37, "true": 1, "pred": 1, "conf": 0.7}, {"subject": 85, "true": 0, "pred": 0, "conf": 0.85}, {"subject": 17, "true": 0, "pred": 0, "conf": 0.84}, {"subject": 53, "true": 0, "pred": 0, "conf": 0.62}, {"subject": 105, "true": 0, "pred": 1, "conf": 0.56}, {"subject": 25, "true": 1, "pred": 1, "conf": 0.69}, {"subject": 85, "true": 1, "pred": 1, "conf": 1.0}, {"subject": 57, "true": 0, "pred": 1, "conf": 0.53}, {"subject": 57, "true": 1, "pred": 0, "conf": 0.89}, {"subject": 41, "true": 0, "pred": 1, "conf": 0.81}, {"subject": 95, "true": 0, "pred": 0, "conf": 0.76}, {"subject": 73, "true": 1, "pred": 1, "conf": 0.85}, {"subject": 85, "true": 0, "pred": 0, "conf": 0.99}, {"subject": 5, "true": 0, "pred": 1, "conf": 0.67}, {"subject": 90, "true": 1, "pred": 0, "conf": 0.9}, {"subject": 57, "true": 0, "pred": 0, "conf": 0.61}, {"subject": 5, "true": 0, "pred": 0, "conf": 0.65}, {"subject": 73, "true": 1, "pred": 0, "conf": 0.65}, {"subject": 99, "true": 0, "pred": 1, "conf": 0.6}, {"subject": 41, "true": 1, "pred": 1, "conf": 0.89}, {"subject": 13, "true": 1, "pred": 0, "conf": 0.51}, {"subject": 17, "true": 0, "pred": 1, "conf": 0.52}, {"subject": 45, "true": 0, "pred": 0, "conf": 0.73}, {"subject": 109, "true": 1, "pred": 0, "conf": 0.71}, {"subject": 69, "true": 0, "pred": 0, "conf": 0.51}, {"subject": 1, "true": 0, "pred": 0, "conf": 0.8}, {"subject": 61, "true": 0, "pred": 0, "conf": 0.71}, {"subject": 9, "true": 1, "pred": 0, "conf": 0.73}, {"subject": 57, "true": 0, "pred": 0, "conf": 0.66}, {"subject": 65, "true": 1, "pred": 1, "conf": 0.61}, {"subject": 17, "true": 1, "pred": 0, "conf": 0.62}, {"subject": 81, "true": 1, "pred": 1, "conf": 0.8}, {"subject": 105, "true": 0, "pred": 1, "conf": 0.66}, {"subject": 69, "true": 0, "pred": 0, "conf": 0.8}, {"subject": 99, "true": 0, "pred": 0, "conf": 0.58}, {"subject": 105, "true": 1, "pred": 0, "conf": 0.64}, {"subject": 21, "true": 0, "pred": 1, "conf": 0.5}, {"subject": 109, "true": 0, "pred": 0, "conf": 0.61}, {"subject": 65, "true": 1, "pred": 1, "conf": 0.95}, {"subject": 29, "true": 1, "pred": 1, "conf": 0.99}, {"subject": 69, "true": 0, "pred": 0, "conf": 0.55}, {"subject": 49, "true": 0, "pred": 0, "conf": 0.73}, {"subject": 33, "true": 1, "pred": 1, "conf": 0.91}, {"subject": 33, "true": 0, "pred": 0, "conf": 0.7}, {"subject": 90, "true": 0, "pred": 0, "conf": 0.75}, {"subject": 29, "true": 0, "pred": 0, "conf": 0.89}, {"subject": 41, "true": 1, "pred": 0, "conf": 0.54}, {"subject": 77, "true": 0, "pred": 1, "conf": 0.58}, {"subject": 57, "true": 1, "pred": 1, "conf": 0.71}, {"subject": 99, "true": 0, "pred": 0, "conf": 0.94}, {"subject": 13, "true": 0, "pred": 1, "conf": 0.62}, {"subject": 17, "true": 1, "pred": 1, "conf": 0.66}]};
var i=0,on=false,ok=0,timer=null,playing=false;
function $(x){return document.getElementById(x)}
function en(){return (typeof lang!=="undefined"?lang:"en")==="en"}
function LR(v){return v===0?(en()?"LEFT hand":"اليد الشمال"):(en()?"RIGHT hand":"اليد اليمين")}
function paint(){
  var tr=i>0?D.trials[i-1]:null;
  $("lampGlow").setAttribute("opacity",on?1:0);$("lampShade").setAttribute("fill",on?"#fde68a":"#334155");
  $("lampState").textContent=i===0?"-":(on?(en()?"LAMP ON":"اللمبة منوّرة"):(en()?"LAMP OFF":"اللمبة مطفية"));
  $("lampState").style.color=on?"#fbbf24":"#8fa2c2";
  $("lpPlay").textContent=playing?(en()?"Pause":"إيقاف مؤقت"):(en()?"Play replay":"شغّل العرض");
  $("lpStep").textContent=en()?"Next trial":"التجربة اللي بعدها";$("lpReset").textContent=en()?"Restart":"من الأول";
  if(tr){
    $("lpN").textContent=i+" / "+D.trials.length;$("lpS").textContent="S"+("00"+tr.subject).slice(-3);
    $("lpT").textContent=LR(tr.true);$("lpP").textContent=LR(tr.pred);$("lpC").textContent=Math.round(tr.conf*100)+"%";
    var good=tr.true===tr.pred;$("lpR").textContent=good?(en()?"Correct":"صح"):(en()?"Wrong":"غلط");$("lpR").style.color=good?"#4ade80":"#f87171";
    $("lpAcc").textContent=Math.round(ok/i*100)+"%  ("+ok+"/"+i+")";
  }else{["lpN","lpS","lpT","lpP","lpC","lpR"].forEach(function(k){$(k).textContent="-"});$("lpAcc").textContent="-";}
  $("lpNote").textContent=(en()?"Accuracy on all ":"الدقة على كل ")+D.n_full+(en()?" held-out trials from ":" تجربة مخفية من ")+D.n_subjects+(en()?" unseen people: ":" شخص جداد: ")+Math.round(D.full_acc*1000)/10+"%";
  var hh="";D.trials.forEach(function(t,k){hh+='<i class="'+(k<i?(t.true===t.pred?"ok":"no"):"")+'"></i>'});$("lpHist").innerHTML=hh;
}
function step(){if(i>=D.trials.length){stop();return}var t=D.trials[i];i++;on=t.pred===1;if(t.true===t.pred)ok++;paint();if(i>=D.trials.length)stop();}
function stop(){playing=false;clearInterval(timer);paint()}
$("lpPlay").onclick=function(){if(playing){stop();return}if(i>=D.trials.length){i=0;ok=0;on=false}playing=true;step();timer=setInterval(step,1400);paint()};
$("lpStep").onclick=function(){stop();step()};
$("lpReset").onclick=function(){stop();i=0;ok=0;on=false;paint()};
$("lang").addEventListener("click",function(){setTimeout(paint,0)});paint();
})();

/* ==================== app (moved out of index.html) ==================== */

(function(){
 var b=document.getElementById("themeBtn");
 function apply(day,save){
   document.body.classList.toggle("day",!!day);
   b.textContent=day?"\u263e":"\u2600";
   if(save){try{localStorage.setItem("nb_theme",day?"day":"dark");}catch(e){}}
   window.dispatchEvent(new Event("nbtheme"));
 }
 var saved=null;try{saved=localStorage.getItem("nb_theme");}catch(e){}
 apply(saved!=="dark",false);
 b.addEventListener("click",function(){apply(!document.body.classList.contains("day"),true);});
 window.NB_THEME={apply:apply,isDay:function(){return document.body.classList.contains("day");}};
})();

/* ==================== app (moved out of index.html) ==================== */

(function(){function f(){var a=document.querySelector("nav a.on");if(a&&a.scrollIntoView)a.scrollIntoView({inline:"center",block:"nearest"});}
window.addEventListener("hashchange",function(){setTimeout(f,50)});window.addEventListener("load",function(){setTimeout(f,300)});})();

/* ==================== app (moved out of index.html) ==================== */

(function(){var n=document.querySelector("nav"),b=document.getElementById("menuBtn");
function set(o){n.classList.toggle("open",o);b.setAttribute("aria-expanded",o);b.textContent=o?"\u2715":"\u2630";}
b.addEventListener("click",function(){set(!n.classList.contains("open"))});
n.querySelectorAll("a").forEach(function(a){a.addEventListener("click",function(){set(false)})});
document.addEventListener("click",function(e){if(!n.contains(e.target))set(false)});
window.addEventListener("hashchange",function(){set(false)});})();

/* ==================== app (moved out of index.html) ==================== */

(function(){
  var VER = true;
  var EN = function(){ try{ return lang==="en"; }catch(e){ return false; } };
  /* theme: respect the stored preference (light is the default) */
  try{ var hi=PAGES.indexOf("hand"); if(hi>=0) PAGES.splice(hi,1); }catch(e){}

  var Q={
    ar:{h:"قرار النموذج على التسجيل ده",
        bench:"المرجع العام (أشخاص جداد)",
        benchNote:"ده رقم النموذج على ناس ماشافهومش وقت التدريب — مش رقم التسجيل اللي فوق.",
        recSum:function(ok,n){return "الموديل صح في "+ok+" من "+n+" تجربة على التسجيل ده ("+Math.round(ok/n*100)+"%)";},
        why:"ليه الرقم ده مختلف عن المرجع العام؟",
        recBody:"التسجيل ده من نفس الشخص اللي النموذج اتدرب على تسجيله، عشان كده الرقم أعلى من المرجع العام. مش دليل إن النموذج هيجيب نفس الرقم مع شخص جديد.",
        dist:function(n,r,l){return "الموديل قسّم التسجيل لـ "+n+" نافذة: "+r+" يمين و"+l+" شمال.";},
        noLab:"الملف مفيهوش إجابات معروفة، فمفيش دقة نحسبها — ده توزيع قرارات النموذج على نوافذ التسجيل.",
        conf:function(p){return " · ثقة آخر نافذة: "+p+"%";},
        empty:"لسه مفيش تسجيل. اختار مثال من فوق أو ارفع ملف.",
        foldTrain:"3. خيارات التدريب المتقدمة (الوضع، القطب، النطاق الترددي، CSP، التنظيم)",
        foldDev:"4. إدخال من جهاز مباشر (USB serial)",
        foldLamp:"تفاصيل إضافية (الشخص، ملاحظة الدقة)",
        nextLamp:"الخطوة اللي بعدها: شوف الموجة وقرار النموذج على تسجيل كامل",
        defName:"S29 run 12 — تسجيل من PhysioNet (بيانات مسجلة)",
        benchLine:function(p,ns){return p+"% على "+ns+" شخص";},
        countLine:function(nf){return nf+" تجربة";},
        hUp:"الملف اللي رفعته",
        unverified:"الموجة فوق من الملف اللي رفعته. مفيش دقة ولا تفسير شمال/يمين للملف ده، لأن مهمة التسجيل وترتيب إجاباته مش متأكدين — مش كل ملف EEG بنفس المهمة. المرجع العام تحت للمقارنة بس.",
        demoTag:"توقع ديمو",
        demoNote:"ده توقع ديمو على تسجيل معروف من نفس الشخص اللي النموذج اتدرب عليه، مش قياس دقة على بياناتك.",
        benchNote2:"ده رقم النموذج على ناس ماشافهومش وقت التدريب — للمقارنة العامة بس.",
        hint:"لسه مفيش بيانات من عندك. ارفع ملف EEG (CSV أو EDF) أو اختار تسجيل من الأمثلة فوق، وهتشوف الموجة وقرار النموذج على نفس الصفحة."},
    en:{h:"The model's decision on this recording",
        bench:"General benchmark (new people)",
        benchNote:"This is the model's number on people it never saw in training, not this recording's number.",
        recSum:function(ok,n){return "The model got "+ok+" of "+n+" trials right on this recording ("+Math.round(ok/n*100)+"%)";},
        why:"Why does this number differ from the general benchmark?",
        recBody:"This recording is from the same person the model was trained on, so the number runs higher than the general benchmark. It does not mean a new person would score the same.",
        dist:function(n,r,l){return "The model split the recording into "+n+" windows: "+r+" right, "+l+" left.";},
        noLab:"The file has no known answers, so there is no accuracy to compute; this is how the model split its windows.",
        conf:function(p){return " · last window confidence: "+p+"%";},
        empty:"No recording yet. Pick an example above or upload a file.",
        foldTrain:"3. Advanced training options (mode, channels, band, CSP, shrinkage)",
        foldDev:"4. Live device input (USB serial)",
        foldLamp:"More detail (person, accuracy note)",
        nextLamp:"Next: see the waveform and the model's decision on a full recording",
        defName:"S29 run 12 — PhysioNet recording (replayed data)",
        benchLine:function(p,ns){return p+"% across "+ns+" people";},
        countLine:function(nf){return Number(nf).toLocaleString("en-US")+" trials";},
        hUp:"Your uploaded file",
        unverified:"The waveform above is your uploaded file. There is no accuracy and no left/right reading for this file, because the task it was recorded for and the order of its labels are not verified. Not every EEG file is the same task. The general benchmark below is for reference only.",
        demoTag:"Demo prediction",
        demoNote:"This is a demo prediction on a known recording from the same person the model trained on, not an accuracy measurement for your data.",
        benchNote2:"This is the model's number on people it never saw in training, for general reference only.",
        hint:"No data of yours yet. Upload an EEG file (CSV or EDF) or pick an example recording above, and the waveform and the model's result appear on this page."}
  };
  function T(){ return EN()? Q.en : Q.ar; }
  function norm(x){ return String(x||"").toLowerCase(); }

  /* ---------- plain-language verdict + separated benchmark ---------- */
  function decide(run){
    var chs=[], want=["c3","cz","c4"];
    want.forEach(function(w){ for(var i=0;i<run.channels.length;i++){ if(norm(run.channels[i]).indexOf(w)===0 && chs.indexOf(i)<0){ chs.push(i); return; } } });
    for(var i=0;i<run.channels.length && chs.length<3;i++) if(chs.indexOf(i)<0) chs.push(i);
    chs=chs.slice(0,3);
    if(!chs.length) return null;
    var betas=chs.map(function(i){ var c=new Cascade(D.sos_beta), o=new Float64Array(run.signal[i].length); for(var k=0;k<o.length;k++) o[k]=c.step(run.signal[i][k]); return o; });
    var lab=(run.events||[]).filter(function(e){ return e.label==="T1"||e.label==="T2"; });
    var wins=[];
    if(lab.length){ lab.forEach(function(e){ if(e.s+WL<=run.n) wins.push({s:e.s,label:e.label}); }); }
    else { for(var p=0;p+WL<=run.n;p+=WL) wins.push({s:p,label:null}); }
    var ok=0,n=0,right=0,left=0,last=0;
    wins.forEach(function(x){
      var win=betas.map(function(b){ return b.subarray(x.s,x.s+WL); });
      var f=cspFeatures(win,D.csp_W), d=ldaDecision(f,D.lda_w,D.lda_b), p=1/(1+Math.exp(-d));
      var pred = d>0?"T2":"T1"; if(pred==="T2") right++; else left++;
      last=Math.max(p,1-p);
      if(x.label){ n++; if(x.label===pred) ok++; }
    });
    return {ok:ok,n:n,right:right,left:left,wins:wins.length,conf:Math.round(last*100),labelled:!!lab.length};
  }
  function paintVerdict(run){
    var t=T(), v=document.getElementById("qlVerdict"), b=document.getElementById("qlBench"),
        fs=document.getElementById("qlRecFold"), sm=document.getElementById("qlRecSum"), rb=document.getElementById("qlRec"),
        h=document.getElementById("qlH");
    if(!v) return;
    h.textContent=t.h;
    var benchNote = t.benchNote;
    if(VER && run && run.verified===false){
      v.textContent=t.unverified; fs.style.display="none"; benchNote=t.benchNote2;
      if(h) h.textContent=t.hUp;
    } else {
      var r=run? decide(run) : null;
      if(!r){ v.textContent=t.empty; fs.style.display="none"; }
      else{
        fs.style.display="";
        if(r.labelled && r.n){
          v.textContent = (VER? t.demoTag+": " : "") + t.recSum(r.ok,r.n);
          sm.textContent=t.why+" · "+t.conf(r.conf).replace(" · ","");
          rb.textContent = (VER? t.demoNote : t.recBody);
        }
        else {
          v.textContent = (VER? t.demoTag+": " : "") + t.dist(r.wins,r.right,r.left);
          sm.textContent=t.noLab; rb.textContent=t.conf(r.conf).replace(" · ","");
        }
      }
    }
    var acc=(typeof D.full_acc==="number")?D.full_acc:0.651, ns=(typeof D.n_subjects==="number")?D.n_subjects:27, nf=(typeof D.n_full==="number")?D.n_full:1215;
    b.innerHTML='<div style="font-weight:700;font-size:13.5px">'+t.bench+' · '+t.benchLine(Math.round(acc*1000)/10, ns)+'</div>'+
                '<div class="mute" style="font-size:12.5px;margin-top:2px">'+t.countLine(nf)+' · '+benchNote+'</div>';
  }
  function currentRun(){
    try{ if(RUNS && RUNS.length){ var r=RUNS[0]; return {channels:r.channels,signal:r.signal,events:r.events,n:r.n,verified:(r.kind==="embedded")}; } }catch(e){}
    try{ return {channels:D.channels.slice(),signal:D.signal,events:(D.events||[]).map(function(e){return {s:e.s,label:e.label};}),n:D.signal[0].length,verified:true}; }catch(e){ return null; }
  }
  window.qlRefresh=function(){ paintVerdict(currentRun()); try{ emptyState(); }catch(e){} };

  /* ---------- data page: order + disclosures ---------- */
  function fold(node, label, open, key){
    var d=document.createElement("details"); d.className="fold";
    if(key) d.dataset.k=key;
    node.parentNode.insertBefore(d, node);
    var sm=document.createElement("summary"); sm.textContent=label; d.appendChild(sm);
    d.appendChild(node); d.open=!!open; return d;
  }
  function restructure(){
    var pd=document.getElementById("p-data"); if(!pd || pd.dataset.done) return;
    var grid=pd.querySelector(".grid2"); if(!grid) return;
    var colL=grid.children[0], colR=grid.children[1];
    var upCard=colL.children[0], trainCard=colL.children[1];
    var resCard=document.getElementById("resCard"), logCard=document.getElementById("logCard");
    var devCard=colR?colR.children[0]:null, ql=document.getElementById("qlCard");
    var replayH=pd.querySelector("h2.sec"), player=document.getElementById("userPlayer");
    var t=T();
    var flow=document.createElement("div"); flow.className="flowcol";
    grid.parentNode.insertBefore(flow, grid);
    flow.appendChild(upCard);
    var hint=document.createElement("div"); hint.id="qlHint"; hint.className="hintline";
    flow.appendChild(hint);
    if(replayH) flow.appendChild(replayH);
    if(player) flow.appendChild(player);
    if(ql) flow.appendChild(ql);
    if(trainCard) flow.appendChild(fold(trainCard, t.foldTrain, false, "train"));
    if(devCard) flow.appendChild(fold(devCard, t.foldDev, false, "dev"));
    if(resCard) flow.appendChild(resCard);
    if(logCard) flow.appendChild(logCard);
    grid.remove();
    pd.dataset.done="1";
    try{ window.dispatchEvent(new Event("resize")); }catch(e){}
  }
  /* ---------- lamp page: fold secondary rows ---------- */
  function lampFold(){
    var lp=document.getElementById("p-lamp"); if(!lp || lp.dataset.done) return;
    var card=document.getElementById("lpNote") ? document.getElementById("lpNote").closest(".card") : null;
    if(!card) return;
    var d=document.createElement("details"); d.className="fold"; d.dataset.k="lamp"; d.style.marginTop="12px";
    var sm=document.createElement("summary"); sm.textContent=T().foldLamp; d.appendChild(sm);
    var body=document.createElement("div"); body.style.padding="0 18px 12px"; d.appendChild(body);
    var personRow=document.getElementById("lpS") ? document.getElementById("lpS").closest(".row") : null;
    if(personRow) body.appendChild(personRow);
    if(document.getElementById("lpNote")) body.appendChild(document.getElementById("lpNote"));
    card.appendChild(d);
    lp.dataset.done="1";
  }
  /* ---------- lamp -> data link ---------- */
  function lampNext(){
    var lp=document.getElementById("p-lamp"); if(!lp || lp.querySelector("#lampNext")) return;
    var wrap=document.createElement("div"); wrap.className="controls"; wrap.id="lampNext"; wrap.style.marginTop="14px";
    var a=document.createElement("a"); a.href="#/data"; a.style.fontWeight="700"; a.textContent=T().nextLamp;
    wrap.appendChild(a); lp.appendChild(wrap);
  }
  /* ---------- default waveform in the player ---------- */
  function defaultRun(){
    try{ if(typeof userP==="undefined" || userP.ds) return;
      userP.load({signal:D.signal.map(function(a){return Float64Array.from(a);}),channels:D.channels.slice(),
        events:(D.events||[]).map(function(e){return {s:e.s,label:e.label,dur:0};}),n:D.signal[0].length,
        name:T().defName, real:true}, null);
    }catch(e){}
  }
  function renumber(){
    var h=document.querySelector("#p-data h2.sec"); if(!h) return;
    var t=h.textContent.replace(/^\s*\d+\.\s*/,"").trim();
    if(!t) return;
    if(h.textContent.trim()!=="2. "+t) h.textContent="2. "+t;
    document.querySelectorAll("#p-data details.fold .card > h2").forEach(function(x){
      var v=x.textContent.replace(/^\s*\d+\.\s*/,"").trim();
      if(v && x.textContent!==v) x.textContent=v;
    });
  }
  function homeCards(){
    var ex=document.getElementById("hExplore"); if(!ex) return;
    var ar=(document.documentElement.lang!=="en"), key=ar?"ar":"en";
    if(ex.dataset.cards===key) return;
    ex.dataset.cards=key;
    var X = ar? {open:"افتح \u2190", more:"المزيد", moresub:"باقي أقسام الموقع — كلها شغالة زي ما هي",
        demo:["العرض المباشر","شوف خط المعالجة شغال على تسجيل حقيقي خطوة بخطوة."],
        data:["بياناتك","حمّل ملف EEG بتاعك ودرّب النموذج وشوف النتيجة."],
        items:[["msg","رسالة بالمخ (عرض)"],["db","التسجيلات"],["exp","التجارب"]]}
      : {open:"Open \u2192", more:"More", moresub:"The rest of the site, all still working",
        demo:["Live demo","Watch the pipeline run on a real recording, step by step."],
        data:["Your data","Load your own EEG file, train the model and see the result."],
        items:[["msg","Brain message (demo)"],["db","Recordings"],["exp","Experiments"]]};
    var h="";
    h+='<a class="tile" href="#/demo"><div class="ic">01</div><b>'+X.demo[0]+'</b><p>'+X.demo[1]+'</p><em>'+X.open+'</em></a>';
    h+='<a class="tile" href="#/data"><div class="ic">02</div><b>'+X.data[0]+'</b><p>'+X.data[1]+'</p><em>'+X.open+'</em></a>';
    h+='<div class="tile morecard"><div class="ic">03</div><b>'+X.more+'</b><p>'+X.moresub+'</p><ul>'
      + X.items.map(function(it){ return '<li><a href="#/'+it[0]+'"><span>'+it[1]+'</span><span class="arw">'+(ar?"\u2190":"\u2192")+'</span></a></li>'; }).join("")
      + '</ul></div>';
    ex.innerHTML=h;
  }
  function emptyState(){
    var up=document.getElementById("userPlayer"); if(!up) return;
    var loaded=false; try{ loaded = (typeof RUNS!=="undefined" && RUNS.length>0); }catch(e){}
    var trials=0; try{ trials = (userP && userP.trials) ? userP.trials.length : 0; }catch(e){}
    var col=up.querySelector(".col");
    if(col){
      if(!loaded) col.style.display="none";
      else{
        col.style.display="";
        var cards=col.querySelectorAll(":scope > .card");
        if(cards[0]) cards[0].style.display = trials? "" : "none";
        if(cards[1]) cards[1].style.display = trials? "" : "none";
        if(cards[2]) cards[2].style.display = "";
      }
    }
    var hint=document.getElementById("qlHint");
    if(hint){
      hint.style.display = loaded ? "none" : "";
      if(!loaded) hint.textContent = T().hint;
    }
  }
  function relabel(){
    var t=T();
    var map={train:t.foldTrain, dev:t.foldDev, lamp:t.foldLamp};
    document.querySelectorAll("details.fold[data-k]").forEach(function(d){
      var sm=d.querySelector("summary"), v=map[d.dataset.k];
      if(sm && v) sm.textContent=v;
    });
    var nx=document.querySelector("#lampNext a"); if(nx) nx.textContent=t.nextLamp;
  }
  function fmtFold(){
    var f=document.querySelector('#p-data [data-i="d_fmt"]');
    if(!f) return;
    if(f.parentElement && f.parentElement.classList.contains("fmtwrap")) return;
    var d=document.createElement("details"); d.className="fold fmtfold";
    var sm=document.createElement("summary");
    sm.innerHTML='<span style="display:block">شكل الملف: CSV و EDF</span><span style="display:block;opacity:.85">File format: CSV and EDF</span>';
    var w=document.createElement("div"); w.className="fmtwrap";
    f.parentNode.insertBefore(d,f); d.appendChild(sm); w.appendChild(f); d.appendChild(w);
    f.style.marginTop="0";
  }
  function wire(){
    restructure(); lampFold(); lampNext(); defaultRun(); qlRefresh(); renumber(); relabel(); emptyState(); homeCards(); fmtFold();
    try{ var ex=document.getElementById("hExplore"); if(ex && !ex.dataset.obs){ ex.dataset.obs="1"; new MutationObserver(function(){ homeCards(); }).observe(ex,{childList:true}); } }catch(e){}
    try{
      if(!document.documentElement.dataset.langobs){
        document.documentElement.dataset.langobs="1";
        new MutationObserver(function(){ setTimeout(function(){ relabel(); qlRefresh(); renumber(); emptyState(); homeCards(); fmtFold(); },80); })
          .observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
      }
    }catch(e){}
    try{ var h=document.querySelector("#p-data h2.sec");
      if(h && !h.dataset.obs){ h.dataset.obs="1"; new MutationObserver(function(){ renumber(); }).observe(h,{childList:true,characterData:true,subtree:true}); }
    }catch(e){}
    try{ if(typeof onRuns==="function"){ var o=onRuns; window.onRuns=function(){ o.apply(this,arguments); qlRefresh(); }; } }catch(e){}
    try{ var oa=window.addFiles; if(typeof oa==="function"){ window.addFiles=async function(){ var r=await oa.apply(this,arguments); setTimeout(function(){ try{qlRefresh(); emptyState();}catch(e){} },150); return r; }; } }catch(e){}
    // re-paint the verdict when the language flips
    try{ var ol=window.setLang; if(typeof ol==="function"){ window.setLang=function(){ ol.apply(this,arguments); setTimeout(qlRefresh,60); }; } }catch(e){}
  }
  window.addEventListener("load", function(){ setTimeout(wire, 350); });
  document.addEventListener("DOMContentLoaded", function(){ setTimeout(wire, 250); });
  window.addEventListener("hashchange", function(){ setTimeout(function(){ wire(); lampNext(); if(location.hash.indexOf("data")>=0){ defaultRun(); qlRefresh(); emptyState(); } }, 120); });
})();

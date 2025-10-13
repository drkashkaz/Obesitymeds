// --- MOCK DATA FOR DYNAMIC RENDERING (LATEST INFO, EXPANDED) ---
const drugData = [
    {
        name: "Semaglutide",
        brands: "Ozempic® (T2D) / Wegovy® (Obesity) / Rybelsus® (PO)",
        manufacturer: "Novo Nordisk",
        status: "Approved",
        agonist: "GLP-1 RA",
        color: "blue",
        hba1c: "-1.5% to -2.0%",
        weightLoss: "-12% to -15%",
        dosing: "Weekly SC / Daily PO",
        cvBenefit: "✓ Proven MACE ↓ (SELECT/SUSTAIN)",
        cost: "$1,349",
        indications: "T2D, Chronic Weight Management, CV Risk Reduction (Obesity)",
        bbwDetail: "Risk of thyroid C-cell tumors (medullary thyroid carcinoma, MTC). Contraindicated in patients with a personal or family history of MTC or in patients with Multiple Endocrine Neoplasia syndrome type 2 (MEN 2).",
        adminAdvice: "Inject weekly on the same day. SC formulation: abdomen, thigh, or upper arm. Oral formulation (Rybelsus): take at least 30 minutes before the first meal/drink/other oral medications with no more than 4 ounces of plain water.",
        sideEffects: [
            { name: "Nausea/Vomiting", incidence: "Common (15-20%)", incidence2: "High", management: "Ensure slow dose titration, eat smaller/blender meals, avoid fatty foods, stay hydrated. OTC antiemetics may be helpful." },
            { name: "Diarrhea/Constipation", incidence: "Common (10-15%)", incidence2: "Medium", management: "Increase fiber intake (constipation) or use OTC anti-diarrheals (diarrhea). Hydration is critical for both." },
            { name: "Acute Pancreatitis", incidence: "Rare (<0.3%)", incidence2: "Low", management: "Discontinue immediately if severe, persistent abdominal pain occurs. Monitor amylase/lipase." }
        ],
        supportPrograms: [
            { name: "NovoCare® Patient Assistance Program", detail: "Provides free medication for eligible uninsured patients." },
            { name: "Manufacturer Savings Card", detail: "Eligible commercially insured patients may pay as little as $25/month." }
        ],
        efficacy_profile: {
            hba1c_max: -2.0,
            weight_max: -14.9,
            weight_units: '%',
            renal_adjustment: 'No dose adjustment for eGFR > 15 mL/min/1.73 m². Use with caution below 15 mL/min/1.73 m².',
            hepatic_adjustment: 'No dose adjustment required.',
            t_half: 7.0,
            pharmacodynamics: 'Long-acting acylated human GLP-1 analogue; high affinity and selectivity for the GLP-1 receptor.'
        },
        eligibility: {
            min_bmi_obesity: 30,
            min_bmi_overweight_comorbidity: 27,
            t2d_approved: true,
            obesity_approved: true,
        },
        scenario_tags: {
            goal: ['max_weight', 'max_a1c', 'cv_protection'],
            comorbidity: ['high_cv_risk'],
            tolerance: ['average_tolerance'],
        },
        trials: [
            { name: "SUSTAIN 1-5 (Efficacy)", description: "Core registration trials establishing SC Semaglutide efficacy vs. placebo, sitagliptin, and insulin in T2D patients.", result: "Superior HbA1c (-1.5% to -2.0%) and weight reduction vs. comparator GLP-1 RAs/placebo." },
            { name: "SUSTAIN 6 (T2D CVOT)", description: "The original Cardiovascular Outcomes Trial (CVOT) in high-risk T2D patients.", result: "26% reduction in 3-point Major Adverse Cardiovascular Events (MACE)." },
            { name: "SELECT (Obesity & CV)", description: "Large CVOT in patients with obesity and established CVD, but without diabetes.", result: "20% reduction in MACE, confirming CV benefit independent of T2D." },
            { name: "PIONEER 1-10 (Oral T2D)", description: "Series of trials investigating the efficacy and safety of the oral tablet formulation (Rybelsus) vs. placebo/active comparators.", result: "Achieved significant HbA1c reduction (up to -1.4%) as an oral therapy." },
            { name: "STEP 1 (Obesity)", description: "Pivotal trial for the 2.4mg dose (Wegovy) in non-diabetic adults with obesity.", result: "Mean weight loss of 14.9% vs 2.4% placebo after 68 weeks." },
            { name: "FLOW (Renal)", description: "Assessing the effect on kidney outcomes (eGFR, proteinuria) in people with type 2 diabetes and chronic kidney disease.", result: "24% reduction in risk of major adverse kidney events." }
        ],
        contraindications: ["History of MTC or MEN 2", "Severe GI disease (e.g., gastroparesis)", "Known hypersensitivity", "History of diabetic retinopathy (SC 2.4mg dose)"],
        ddi_notes: "Slows absorption of co-administered oral medications. Counsel patients to take narrow therapeutic index drugs (e.g., levothyroxine, oral contraceptives) **1 hour before** Semaglutide.",
        coverage_tier: "Tier 2 Preferred",
        cost_access: { tier1: 35, tier2: 60, tier3: 100 }
    },
    {
        name: "Tirzepatide",
        brands: "Mounjaro® (T2D) / Zepbound® (Obesity)",
        manufacturer: "Eli Lilly",
        status: "Approved",
        agonist: "Dual Agonist (GLP-1/GIP)",
        color: "purple",
        hba1c: "-2.0% to -2.5%",
        weightLoss: "-15% to -22%",
        dosing: "Weekly SC",
        cvBenefit: "Favorable early data; Full CVOT (SURPASS-CVOT) data anticipated Q4 2025.",
        cost: "$1,023",
        indications: "T2D, Chronic Weight Management",
        bbwDetail: "Risk of thyroid C-cell tumors (medullary thyroid carcinoma, MTC). Contraindicated in patients with a personal or family history of MTC or in patients with Multiple Endocrine Neoplasia syndrome type 2 (MEN 2).",
        adminAdvice: "Inject weekly on the same day. Subcutaneous injection into the abdomen, thigh, or upper arm. Rotate injection site weekly. Can be taken any time of day.",
        sideEffects: [
            { name: "Nausea/Vomiting", incidence: "Very Common (20-25%)", incidence2: "Very High", management: "Similar to GLP-1 RA management; slow titration is paramount. Symptoms peak during dose escalation then typically subside." },
            { name: "Dyspepsia/Bloating", incidence: "Common (10%)", incidence2: "Medium", management: "Avoid overeating; stop eating when 80% full. Limit carbonated drinks." },
            { name: "Acute Kidney Injury", incidence: "Warning", incidence2: "Low", management: "Report severe vomiting/diarrhea immediately. Use with caution in patients with pre-existing renal impairment." }
        ],
        supportPrograms: [
            { name: "Lilly Answers Center", detail: "Dedicated support hub for eligibility and co-pay assistance programs." },
            { name: "Zepbound Savings Card", detail: "Commercially insured patients may pay as low as $25 for a 1- or 3-month supply." }
        ],
        efficacy_profile: {
            hba1c_max: -2.5,
            weight_max: -22.5,
            weight_units: '%',
            renal_adjustment: 'No dose adjustment required across all renal function levels (including end-stage renal disease).',
            hepatic_adjustment: 'No dose adjustment required.',
            t_half: 5.0,
            pharmacodynamics: 'Dual GIP and GLP-1 receptor agonist, leveraging both incretin pathways for enhanced glucose and weight control.'
        },
        eligibility: {
            min_bmi_obesity: 30,
            min_bmi_overweight_comorbidity: 27,
            t2d_approved: true,
            obesity_approved: true,
        },
        scenario_tags: {
            goal: ['max_weight', 'max_a1c'],
            comorbidity: ['renal_impairment'],
            tolerance: ['low_intolerance'],
        },
        trials: [
            { name: "SURPASS 1-5 (T2D Efficacy)", description: "Core trials establishing efficacy in T2D vs. placebo, Semaglutide (SURPASS-2), and basal insulin.", result: "Superior HbA1c (up to -2.5%) and weight loss compared to all active and inactive comparators." },
            { name: "SURPASS-4 (CV Risk)", description: "Trial in T2D patients with high CV risk.", result: "Significantly reduced composite renal and cardiovascular microvascular outcomes (Hazard Ratio: 0.74)." },
            { name: "SURMOUNT 1 (Obesity)", description: "Pivotal weight management trial in adults with obesity but without T2D.", result: "Up to 22.5% mean weight loss (24 kg) at the highest dose after 72 weeks." },
            { name: "SURMOUNT 2 (Obesity/T2D)", description: "Weight management trial specifically in adults with obesity and T2D.", result: "Mean weight loss of 13.4% to 15.7%, demonstrating effectiveness in patients with established diabetes." },
            { name: "SURMOUNT-3 (Maintenance)", description: "Trial focusing on weight maintenance after initial intensive lifestyle intervention.", result: "Superior weight maintenance compared to placebo after lead-in phase." },
            { name: "SURPASS-CVOT", description: "Ongoing dedicated CV outcomes trial.", result: "Anticipated data Q4 2025." }
        ],
        contraindications: ["History of MTC or MEN 2", "Severe GI disease (e.g., gastroparesis)", "Known hypersensitivity", "Personal or family history of pancreatitis"],
        ddi_notes: "Significant gastric emptying delay, potentially impacting medications where speed of onset is critical. Same counseling as Semaglutide for oral medications.",
        coverage_tier: "Tier 2 Preferred",
        cost_access: { tier1: 35, tier2: 60, tier3: 100 }
    },
    {
        name: "Liraglutide",
        brands: "Victoza® (T2D) / Saxenda® (Obesity)",
        manufacturer: "Novo Nordisk",
        status: "Approved",
        agonist: "GLP-1 RA",
        color: "green",
        hba1c: "-1.0% to -1.5%",
        weightLoss: "-5% to -8%",
        dosing: "Daily SC",
        cvBenefit: "✓ Proven MACE ↓ (LEADER Trial)",
        cost: "$1,627",
        indications: "T2D, Chronic Weight Management (Daily Dose)",
        bbwDetail: "Risk of thyroid C-cell tumors (medullary thyroid carcinoma, MTC). Contraindicated in patients with a personal or family history of MTC or in patients with Multiple Endocrine Neoplasia syndrome type 2 (MEN 2).",
        adminAdvice: "Inject daily, independent of meals. The daily dosing requires meticulous patient adherence. Best administered at the same time each day.",
        sideEffects: [
            { name: "Nausea/Vomiting", incidence: "Common (15%)", incidence2: "Medium", management: "Reduce initial dose. Daily titration allows for very fine control of dose based on tolerance. Symptoms often resolve quickly." },
            { name: "Injection Site Reactions", incidence: "Minor (5%)", incidence2: "Low", management: "Rotate injection sites frequently. Reactions are typically mild and transient." },
            { name: "Hypoglycemia", incidence: "Risk (if combined with Sulfonylurea/Insulin)", incidence2: "Medium", management: "Reduce dose of concomitant sulfonylurea or insulin when initiating Liraglutide." }
        ],
        supportPrograms: [
            { name: "NovoCare® (Victoza/Saxenda)", detail: "Various savings and patient support programs available based on insurance status and indication." }
        ],
        efficacy_profile: {
            hba1c_max: -1.5,
            weight_max: -8.0,
            weight_units: '%',
            renal_adjustment: 'No dose adjustment required for mild/moderate impairment. Not recommended for severe (eGFR < 30 mL/min/1.73 m²).',
            hepatic_adjustment: 'No dose adjustment required for mild/moderate impairment. Use with caution in severe.',
            t_half: 13.0,
            pharmacodynamics: 'Short half-life (13 hours) acylated GLP-1 analogue, requiring once-daily dosing.'
        },
        eligibility: {
            min_bmi_obesity: 30,
            min_bmi_overweight_comorbidity: 27,
            t2d_approved: true,
            obesity_approved: true,
        },
        scenario_tags: {
            goal: ['max_a1c', 'cv_protection'],
            comorbidity: ['hepatic_impairment'],
            tolerance: ['low_intolerance'],
        },
        trials: [
            { name: "LEADER (CVOT)", description: "Cardiovascular outcomes trial demonstrating CV safety and benefit in high-risk T2D patients.", result: "13% reduction in 3-point MACE." },
            { name: "SCALE (Obesity)", description: "Weight management trials using the 3.0 mg daily dose (Saxenda) in non-diabetic patients.", result: "Mean weight loss of 5-8% vs 2.6% placebo at 56 weeks." },
            { name: "PEDIATRIC (Obesity)", description: "Pediatric weight management trial in adolescents (12-17 years old) with obesity.", result: "Established safety and efficacy for adolescents (approved indication)." }
        ],
        contraindications: ["History of MTC or MEN 2", "History of pancreatitis", "Known hypersensitivity", "Severe renal impairment"],
        ddi_notes: "Minimal DDI concerns due to daily dosing and specific half-life. **Monitor for hypoglycemia** if used with insulin/sulfonylureas.",
        coverage_tier: "Tier 3 Non-Preferred",
        cost_access: { tier1: 50, tier2: 75, tier3: 120 }
    },
    {
        name: "Dulaglutide",
        brands: "Trulicity®",
        manufacturer: "Eli Lilly",
        status: "Approved",
        agonist: "GLP-1 RA",
        color: "gray",
        hba1c: "-1.3% to -1.6%",
        dosing: "Weekly SC",
        weightLoss: "-3% to -5%",
        cvBenefit: "✓ Proven MACE ↓ (REWIND Trial)",
        cost: "$936",
        indications: "T2D, CV Risk Reduction (Broad Population)",
        bbwDetail: "Risk of thyroid C-cell tumors (medullary thyroid carcinoma, MTC). Contraindicated in patients with a personal or family family history of MTC or in patients with Multiple Endocrine Neoplasia syndrome type 2 (MEN 2).",
        adminAdvice: "Inject once weekly, any time of day, with or without meals. The pre-filled pen is designed for ease of use (single-use device, hidden needle).",
        sideEffects: [
            { name: "Nausea/Vomiting", incidence: "Moderate (12%)", incidence2: "Medium", management: "Relatively low GI side effect rate. Use standard titration and counsel on small, frequent meals." },
            { name: "Gastroparesis/Ileus", incidence: "Rare", incidence2: "Low", management: "Due to gastric emptying delay; monitor for severe constipation or inability to pass gas/stool." },
            { name: "Injection Site Reactions", incidence: "Minor (4%)", incidence2: "Low", management: "Pre-filled pen is generally well-tolerated. Rotate sites." }
        ],
        supportPrograms: [
            { name: "Trulicity Savings Card", detail: "Commercially insured patients may pay as little as $25/month." }
        ],
        efficacy_profile: {
            hba1c_max: -1.6,
            weight_max: -4.5,
            weight_units: '%',
            renal_adjustment: 'No dose adjustment needed across all stages of chronic kidney disease (CKD).',
            hepatic_adjustment: 'No dose adjustment required.',
            t_half: 4.7,
            pharmacodynamics: 'Modified human GLP-1 peptide fused to an IgG4-Fc fragment to extend half-life to ~1 week.'
        },
        eligibility: {
            min_bmi_obesity: 999,
            min_bmi_overweight_comorbidity: 999,
            t2d_approved: true,
            obesity_approved: false,
        },
        scenario_tags: {
            goal: ['max_a1c', 'cv_protection', 'ease_of_use'],
            comorbidity: ['high_cv_risk', 'renal_impairment', 'hepatic_impairment'],
            tolerance: ['high_tolerance'],
        },
        trials: [
            { name: "REWIND (CVOT)", description: "CV outcomes trial demonstrating primary prevention benefit in T2D patients, many without established CVD.", result: "12% reduction in MACE, confirming cardiovascular protection." },
            { name: "AWARD 1-5 (Efficacy)", description: "Series of trials establishing dose-dependent efficacy in glycemic control vs. placebo and other T2D agents.", result: "Achieved target HbA1c levels in up to 78% of patients." },
            { name: "AWARD-11 (High Dose)", description: "Trial evaluating the efficacy of the higher 3.0 mg and 4.5 mg doses.", result: "Showed superior HbA1c and weight reduction compared to the 1.5 mg dose." }
        ],
        contraindications: ["History of MTC or MEN 2", "Known hypersensitivity"],
        ddi_notes: "Minimal impact on gastric emptying rate compared to Semaglutide/Tirzepatide, leading to fewer concerns regarding oral contraceptive/antibiotic timing. Safe for use across all CKD stages.",
        coverage_tier: "Tier 1 Covered",
        cost_access: { tier1: 25, tier2: 40, tier3: 75 }
    },
    {
        name: "Exenatide",
        brands: "Byetta® (BID) / Bydureon BCise® (Weekly)",
        manufacturer: "AstraZeneca / Amylin",
        status: "Approved",
        agonist: "GLP-1 RA",
        color: "gray",
        hba1c: "-0.8% to -1.2%",
        weightLoss: "-2% to -4%",
        dosing: "BID SC / Weekly SC",
        cvBenefit: "Neutral/Favorable (EXSCEL Trial)",
        cost: "$850",
        indications: "T2D",
        bbwDetail: "Risk of thyroid C-cell tumors (medullary thyroid carcinoma, MTC). Contraindicated in patients with a personal or family history of MTC or in patients with Multiple Endocrine Neoplasia syndrome type 2 (MEN 2).",
        adminAdvice: "Byetta is injected twice daily before the morning and evening meals. Bydureon (weekly) must be thoroughly mixed/shaken before administration to ensure proper suspension.",
        sideEffects: [
            { name: "Nausea", incidence: "High (40% for BID)", incidence2: "Very High", management: "BID formulation has highest incidence; switch to weekly or use antiemetics. Administer BID before meals." },
            { name: "Injection Site Nodules", incidence: "Common (Weekly)", incidence2: "High", management: "Rotate sites diligently. Nodules are subcutaneous inflammatory responses that usually resolve." },
            { name: "Hypoglycemia", incidence: "Risk (if combined with Insulin/SU)", incidence2: "Medium", management: "Reduce concomitant medication doses." }
        ],
        supportPrograms: [
            { name: "AZ&Me Prescription Savings Programs", detail: "Supports uninsured and Medicare Part D patients." }
        ],
        efficacy_profile: {
            hba1c_max: -1.2,
            weight_max: -4.0,
            weight_units: '%',
            renal_adjustment: 'Not recommended for eGFR < 30 mL/min/1.73 m². Requires dose reduction for CrCl < 50 mL/min for BID.',
            hepatic_adjustment: 'No dose adjustment required.',
            t_half: 2.4,
            pharmacodynamics: 'Synthetic version of exendin-4 (from Gila monster saliva). Short half-life requires BID or microsphere suspension (BCise) for weekly.'
        },
        eligibility: {
            min_bmi_obesity: 999,
            min_bmi_overweight_comorbidity: 999,
            t2d_approved: true,
            obesity_approved: false,
        },
        scenario_tags: {
            goal: ['max_a1c'],
            comorbidity: ['hepatic_impairment'],
            tolerance: ['high_tolerance'],
        },
        trials: [
            { name: "EXSCEL (CVOT)", description: "CV outcomes trial for once-weekly Exenatide.", result: "Non-inferiority demonstrated; neutral effect on MACE compared to placebo." },
            { name: "DURATION (Efficacy)", description: "Series of trials establishing the efficacy of the weekly formulation versus the BID formulation and other T2D drugs.", result: "Weekly dosing showed better tolerability and similar or better efficacy." }
        ],
        contraindications: ["History of MTC or MEN 2", "eGFR < 30 mL/min/1.73 m²", "Known hypersensitivity"],
        ddi_notes: "Take oral drugs (e.g., antibiotics, contraceptives) **one hour prior** to Exenatide injections due to gastric emptying delay.",
        coverage_tier: "Tier 3 Non-Preferred",
        cost_access: { tier1: 45, tier2: 65, tier3: 110 }
    },
    {
        name: "Lixisenatide",
        brands: "Adlyxin®",
        manufacturer: "Sanofi",
        status: "Approved",
        agonist: "GLP-1 RA",
        color: "gray",
        hba1c: "-0.7% to -0.9%",
        weightLoss: "-1% to -3%",
        dosing: "Daily SC",
        cvBenefit: "Neutral (ELIXA Trial)",
        cost: "$780",
        indications: "T2D",
        bbwDetail: "Risk of thyroid C-cell tumors (medullary thyroid carcinoma, MTC). Contraindicated in patients with a personal or family history of MTC or in patients with Multiple Endocrine Neoplasia syndrome type 2 (MEN 2).",
        adminAdvice: "Injected once daily within one hour before the first meal of the day to target postprandial glucose.",
        sideEffects: [
            { name: "Nausea/Vomiting", incidence: "Common (10%)", incidence2: "Medium", management: "Lower risk profile than long-acting RAs. Ensure administration before the first meal." },
            { name: "Hypoglycemia", incidence: "Risk (if combined with Sulfonylurea/Insulin)", incidence2: "Medium", management: "Reduce concomitant medication doses." },
            { name: "Hypersensitivity/Anaphylaxis", incidence: "Rare", incidence2: "Low", management: "Discontinue if angioedema or severe allergic reaction occurs." }
        ],
        supportPrograms: [
            { name: "Sanofi Patient Connection", detail: "Provides resources and support for prescription access and affordability." }
        ],
        efficacy_profile: {
            hba1c_max: -0.9,
            weight_max: -3.0,
            weight_units: '%',
            renal_adjustment: 'No adjustment required for eGFR > 30 mL/min/1.73 m². Not studied in end-stage renal disease.',
            hepatic_adjustment: 'No dose adjustment required.',
            t_half: 3.0,
            pharmacodynamics: 'Short-acting GLP-1 analogue targeting postprandial glucose control. Short half-life requires daily dosing.'
        },
        eligibility: {
            min_bmi_obesity: 999,
            min_bmi_overweight_comorbidity: 999,
            t2d_approved: true,
            obesity_approved: false,
        },
        scenario_tags: {
            goal: ['max_a1c'],
            comorbidity: [],
            tolerance: ['low_intolerance'],
        },
        trials: [
            { name: "ELIXA (CVOT)", description: "Cardiovascular outcomes trial in T2D patients who recently experienced an acute coronary syndrome.", result: "Non-inferiority demonstrated; neutral effect on MACE compared to placebo." }
        ],
        contraindications: ["History of MTC or MEN 2", "Known hypersensitivity"],
        ddi_notes: "Injected immediately prior to a meal. Counsel patients to take oral drugs at least **1 hour prior** to the injection due to the rapid onset and gastric effects.",
        coverage_tier: "Tier 3 Non-Preferred",
        cost_access: { tier1: 45, tier2: 65, tier3: 110 }
    },
    {
        name: "Retatrutide",
        brands: "Triple Agonist",
        manufacturer: "Eli Lilly (Pipeline)",
        status: "Phase III",
        agonist: "Triple Agonist (GLP-1/GIP/GCG)",
        color: "orange",
        hba1c: "-2.5%+",
        weightLoss: "-20% to -24%",
        dosing: "Weekly SC",
        cvBenefit: "Trials Ongoing (Expected 2026+)",
        cost: "Pipeline",
        indications: "T2D, Chronic Weight Management (Future Indications)",
        bbwDetail: "Expected to carry the same MTC risk warning as other long-acting GLP-1 agonists.",
        adminAdvice: "Expected to be a once-weekly subcutaneous injection via an auto-injector pen (similar to Tirzepatide).",
        sideEffects: [
            { name: "Gastrointestinal", incidence: "High (similar to Tirzepatide)", incidence2: "Very High", management: "Symptoms are dose-dependent; slow, methodical titration is essential. May require prophylactic antiemetics early in therapy." },
            { name: "Glucagon-mediated effects", incidence: "Theoretical Risk", incidence2: "Medium", management: "Monitor for transient increases in heart rate at higher doses, a known effect of glucagon agonism." }
        ],
        supportPrograms: [
            { name: "N/A", detail: "Drug is in development. Patient support programs will be established upon FDA/EMA approval." }
        ],
        efficacy_profile: {
            hba1c_max: -2.5,
            weight_max: -24.2,
            weight_units: '%',
            renal_adjustment: 'Currently under investigation in Phase 3 trials.',
            hepatic_adjustment: 'Currently under investigation in Phase 3 trials.',
            t_half: 4.8,
            pharmacodynamics: 'Triple agonist stimulating GLP-1, GIP, and Glucagon receptors, promoting enhanced satiety and energy expenditure.'
        },
        eligibility: {
            min_bmi_obesity: 30,
            min_bmi_overweight_comorbidity: 27,
            t2d_approved: true,
            obesity_approved: true,
        },
        scenario_tags: {
            goal: ['max_weight'],
            comorbidity: [],
            tolerance: ['high_tolerance'],
        },
        trials: [
            { name: "TRIUMPH-1 (Phase 2b)", description: "Pivotal Phase 2b study in patients with obesity, demonstrating unprecedented efficacy.", result: "Up to 24.2% mean weight loss at 48 weeks (compared favorably to dual/mono-agonists)." },
            { name: "SYNCHRONY (Phase 3)", description: "Ongoing phase 3 program evaluating efficacy and safety across T2D and obesity indications globally.", result: "Ongoing/Anticipated 2026+. Primary data endpoints expected in late 2025/early 2026." }
        ],
        contraindications: ["Expected MTC/MEN 2 risk", "Severe GI disease", "Safety profile pending Phase 3 completion"],
        ddi_notes: "Expected to cause significant gastric emptying delay. Strict timing and close monitoring of oral medications will be required.",
        coverage_tier: "Pipeline - N/A",
        cost_access: { tier1: 0, tier2: 0, tier3: 0 }
    },
    {
        name: "Oral Semaglutide",
        brands: "Rybelsus® (PO)",
        manufacturer: "Novo Nordisk",
        status: "Approved",
        agonist: "GLP-1 RA",
        color: "blue",
        hba1c: "-0.9% to -1.4%",
        weightLoss: "-3% to -5%",
        dosing: "Daily PO",
        cvBenefit: "✓ Proven MACE ↓ (PIONEER 6)",
        cost: "$1,150",
        indications: "T2D",
        bbwDetail: "Risk of thyroid C-cell tumors (medullary thyroid carcinoma, MTC). Contraindicated in patients with a personal or family history of MTC or in patients with Multiple Endocrine Neoplasia syndrome type 2 (MEN 2).",
        adminAdvice: "Take once daily upon waking, at least 30 minutes before first food, beverage, or other oral medications, with no more than 4 ounces of plain water.",
        sideEffects: [
            { name: "Nausea/Vomiting", incidence: "Common (15%)", incidence2: "Medium", management: "Pill timing relative to food intake is critical for reducing GI side effects. Strict adherence to administration instructions is necessary." },
            { name: "Abdominal Pain", incidence: "Common (9%)", incidence2: "Medium", management: "Transient, often resolves after initial titration phase. Rule out pancreatitis if severe." },
            { name: "Diarrhea/Constipation", incidence: "Common (10%)", incidence2: "Medium", management: "Hydration and fiber counseling is key; ensure adherence to fasting guidelines to minimize GI distress." }
        ],
        supportPrograms: [
            { name: "NovoCare® Patient Assistance Program", detail: "Provides free medication for eligible uninsured patients." },
            { name: "Oral Savings Card", detail: "Eligible commercially insured patients may pay as little as $10/month." }
        ],
        efficacy_profile: {
            hba1c_max: -1.4,
            weight_max: -5.0,
            weight_units: '%',
            renal_adjustment: 'No dose adjustment required for mild/moderate/severe impairment. Use with caution in end-stage renal disease.',
            hepatic_adjustment: 'No dose adjustment required.',
            t_half: 7.0,
            pharmacodynamics: 'SC formulation packaged with an absorption enhancer (SNAC) to facilitate oral absorption.'
        },
        eligibility: {
            min_bmi_obesity: 999,
            min_bmi_overweight_comorbidity: 999,
            t2d_approved: true,
            obesity_approved: false,
        },
        scenario_tags: {
            goal: ['ease_of_use', 'max_a1c'],
            comorbidity: ['renal_impairment'],
            tolerance: ['low_intolerance'],
        },
        trials: [
            { name: "PIONEER 1-10 (T2D PO)", description: "Comprehensive Phase 3 program for the oral formulation vs. placebo and active comparators.", result: "PIONEER 6 confirmed CV safety (non-inferiority) in high-risk patients." },
            { name: "PIONEER 3 (vs. Sitagliptin)", description: "Trial comparing oral semaglutide to sitagliptin, standard T2D therapy.", result: "Superior A1C reduction (up to -1.4%) vs. sitagliptin (-0.9%)." }
        ],
        contraindications: ["History of MTC or MEN 2", "Severe GI disease", "Pregnancy/Lactation"],
        ddi_notes: "Strict **30-minute fasting requirement** for all oral meds/food/drinks before and after administration. This is crucial for efficacy and DDI management.",
        coverage_tier: "Tier 2 Preferred",
        cost_access: { tier1: 40, tier2: 65, tier3: 90 }
    },
];

// NEW DATA FOR HIGH RISK GUIDANCE
const highRiskGuidanceData = [
    { 
        category: "gi_risk", 
        title: "Severe GERD / IBD / Pre-existing Gastroparesis", 
        advice: "GLP-1 RAs are typically **contraindicated** in confirmed gastroparesis. In severe GERD or IBD, monitor closely. The gastric-slowing effect can worsen reflux/vomiting and potentially exacerbate IBD symptoms. Recommend agents with **lower GI burden**, like Dulaglutide, or a short-acting agent (Lixisenatide, Liraglutide daily dosing).",
        caution: true
    },
    { 
        category: "post_bariatric", 
        title: "Post-Bariatric Surgery Patients", 
        advice: "Use is **common but requires caution**. The enhanced gastric-delay action can cause severe nausea or dumping syndrome. **Start at the absolute lowest dose** and titrate very slowly. Prefer agents with lower peak effect (e.g., Dulaglutide) or agents approved for T2D first.",
        caution: true
    },
    { 
        category: "thyroid_risk", 
        title: "History of Thyroid Nodules or FNAB", 
        advice: "All long-acting GLP-1 RAs carry a Black Box Warning for MTC risk. If patient has non-MTC thyroid cancer history, use with extreme caution and **intensive monitoring of serum calcitonin levels** is recommended. **Absolute contraindication** if MTC or MEN 2 history exists.",
        caution: true
    },
    { 
        category: "pre_pregnancy", 
        title: "Pre-Conception / Pregnancy", 
        advice: "GLP-1 RAs are **Category X (Contraindicated) in pregnancy**. Must be discontinued 2 months prior to planned conception due to long half-lives (especially Semaglutide/Tirzepatide). Counsel all women of childbearing potential on contraception.",
        caution: true
    },
    { 
        category: "gi_risk", 
        title: "Diabetic Retinopathy (Rapid A1C Drop)", 
        advice: "Rapid improvement in glycemic control can temporarily worsen diabetic retinopathy, especially with high-efficacy agents (Semaglutide 2.4mg, Tirzepatide). Patients should receive a **retinal exam** prior to initiation and careful follow-up.",
        caution: true
    },
    { 
        category: "renal_impairment", 
        title: "Severe Renal Impairment (ESRD/Dialysis)", 
        advice: "Dulaglutide and Tirzepatide do not require dose adjustment. Exenatide and Liraglutide are **not recommended** for severe renal impairment (eGFR < 30 mL/min/1.73m²). Oral Semaglutide should be used with caution.",
        caution: true
    }
];

// --- UTILITY FUNCTIONS ---

// Simple Exponential Backoff
const MAX_RETRIES = 3;
const initialDelay = 1000;

async function fetchWithRetry(apiCall, retries = 0) {
    try {
        return await apiCall();
    } catch (error) {
        if (retries < MAX_RETRIES) {
            const delay = initialDelay * Math.pow(2, retries);
            console.warn(`Request failed. Retrying in ${delay / 1000}s... (Attempt ${retries + 1}/${MAX_RETRIES})`);
            await new Promise(resolve => setTimeout(resolve, delay));
            return fetchWithRetry(apiCall, retries + 1);
        } else {
            console.error("API call failed after max retries.", error);
            throw new Error("Failed to fetch data after multiple retries.");
        }
    }
}

// --- GEMINI API INTEGRATION ---
async function askGemini() {
    const userQuery = document.getElementById('aiQueryInput').value.trim();
    const responseArea = document.getElementById('aiResponseArea');
    const sourcesArea = document.getElementById('aiSourcesArea');
    const sourcesList = document.getElementById('aiSourcesList');
    const askButton = document.getElementById('askAiButton');
    const spinner = document.getElementById('aiSpinner');
    const buttonText = document.getElementById('aiButtonText');

    if (!userQuery) {
        responseArea.innerHTML = '<p class="text-sm text-red-600">Please enter a question for the clinical consultant.</p>';
        responseArea.classList.remove('bg-indigo-100');
        responseArea.classList.add('bg-indigo-50');
        sourcesArea.classList.add('hidden');
        return;
    }

    askButton.disabled = true;
    buttonText.textContent = 'Analyzing...';
    spinner.classList.remove('hidden');
    responseArea.innerHTML = `<p class="text-sm text-indigo-600 flex items-center font-medium"><svg class="animate-spin mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>Synthesizing response from current medical literature...</p>`;
    responseArea.classList.remove('bg-red-100', 'bg-indigo-50');
    sourcesArea.classList.add('hidden');
    sourcesList.innerHTML = '';

    const systemPrompt = "You are a Senior Clinical Consultant specializing in incretin mimetic therapies (GLP-1 RAs, Dual, and Triple Agonists). Provide concise, evidence-based responses only. Use a professional, authoritative tone, suitable for healthcare providers. **Strictly cite all information generated from the search tool.** Highlight key medical terminology using markdown bolding.";
    const apiKey = ""; 
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;

    const payload = {
        contents: [{ parts: [{ text: userQuery }] }],
        tools: [{ "google_search": {} }],
        systemInstruction: {
            parts: [{ text: systemPrompt }]
        },
    };

    try {
        const apiCall = async () => {
            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                throw new Error(`API call failed with status: ${response.status}`);
            }
            return response.json();
        };

        const result = await fetchWithRetry(apiCall);
        const candidate = result.candidates?.[0];

        if (candidate && candidate.content?.parts?.[0]?.text) {
            const text = candidate.content.parts[0].text;
            let sources = [];
            const groundingMetadata = candidate.groundingMetadata;
            
            if (groundingMetadata && groundingMetadata.groundingAttributions) {
                sources = groundingMetadata.groundingAttributions
                    .map(attribution => ({
                        uri: attribution.web?.uri,
                        title: attribution.web?.title,
                    }))
                    .filter(source => source.uri && source.title);
            }

            responseArea.innerHTML = `<div class="prose prose-sm p-2">${text}</div>`;
            responseArea.classList.remove('bg-indigo-50');
            responseArea.classList.add('bg-indigo-100');

            if (sources.length > 0) {
                sourcesArea.classList.remove('hidden');
                sourcesList.innerHTML = sources.map(source => 
                    `<li><a href="${source.uri}" target="_blank" class="text-blue-600 hover:text-blue-800 hover:underline">${source.title}</a></li>`
                ).join('');
            } else {
                sourcesArea.classList.add('hidden');
            }

        } else {
            responseArea.innerHTML = '<p class="text-sm text-red-600 font-bold">Response synthesis failed. The consultant could not generate a valid answer. Please try rephrasing the query.</p>';
            responseArea.classList.remove('bg-indigo-100');
            responseArea.classList.add('bg-red-100');
        }

    } catch (error) {
        console.error('Gemini API request failed:', error);
        responseArea.innerHTML = `<p class="text-sm text-red-600 font-bold">Error connecting to the Clinical Consultant API.</p><p class="text-xs text-red-700">Details: ${error.message}. Please check console for retry logs.</p>`;
        responseArea.classList.remove('bg-indigo-100');
        responseArea.classList.add('bg-red-100');
    } finally {
        askButton.disabled = false;
        buttonText.textContent = 'Ask Consultant';
        spinner.classList.add('hidden');
    }
}

// --- RENDERING FUNCTIONS ---

function renderDrugCards(drugs, containerId = 'drugCardsContainer') {
    const container = document.getElementById(containerId);
    const noResults = document.getElementById('noResultsMessage');
    
    if (!container) return;
    
    container.innerHTML = '';

    if (drugs.length === 0 && containerId === 'drugCardsContainer') {
        container.classList.add('grid-cols-1');
        if (noResults) noResults.classList.remove('hidden');
        return;
    } else if (drugs.length === 0 && containerId === 'filteredScenarioCards') {
        container.innerHTML = '<p class="text-gray-600 text-sm col-span-full p-4 bg-gray-50 rounded-lg">No currently approved or pipeline drugs match this specific clinical profile. Consider adjusting your criteria.</p>';
        return;
    }

    if (containerId === 'drugCardsContainer') {
        container.classList.remove('grid-cols-1');
        if (noResults) noResults.classList.add('hidden');
    }

    drugs.forEach(drug => {
        const isPipeline = drug.status !== 'Approved';
        const statusColor = isPipeline ? 'orange' : 'green';
        const cardColor = isPipeline ? 'orange' : drug.color;
        const cvColor = drug.cvBenefit.includes('Proven') || drug.cvBenefit.includes('MACE') ? 'text-green-600' : (drug.cvBenefit.includes('Ongoing') ? 'text-blue-600' : 'text-gray-600');
        
        const trialTags = drug.trials.slice(0, 3).map(t => `<span class="px-2 py-1 bg-${cardColor}-100 text-${cardColor}-800 text-xs rounded-full">${t.name.split(' ')[0]}</span>`).join('');
        
        const cardHtml = `
            <div class="drug-card bg-white border-2 border-${cardColor}-200 rounded-xl p-4 shadow-md" onclick="openModal('${drug.name}')">
                <div class="flex justify-between mb-3 items-start">
                    <div>
                        <h3 class="text-2xl font-bold">${drug.name}</h3>
                        <p class="text-sm text-gray-600">${drug.brands}</p>
                        <p class="text-xs text-gray-500">${drug.manufacturer}</p>
                    </div>
                    <span class="px-3 py-1 bg-${statusColor}-500 text-white text-xs rounded-full h-fit font-semibold ${isPipeline ? 'pulse-animation' : ''}">${drug.status}</span>
                </div>
                <div class="space-y-2 text-sm mb-4">
                    <div class="flex justify-between p-2 bg-gray-50 rounded-lg border border-gray-100">
                        <span class="text-gray-600">📉 HbA1c Reduction:</span>
                        <span class="font-bold">${drug.hba1c}</span>
                    </div>
                    <div class="flex justify-between p-2 bg-gray-50 rounded-lg border border-gray-100">
                        <span class="text-gray-600">⚖️ Weight Loss:</span>
                        <span class="font-bold text-green-600">${drug.weightLoss}</span>
                    </div>
                    <div class="flex justify-between p-2 bg-gray-50 rounded-lg border border-gray-100">
                        <span class="text-gray-600">💉 Dosing:</span>
                        <span class="font-bold">${drug.dosing}</span>
                    </div>
                    <div class="flex justify-between p-2 bg-gray-50 rounded-lg border border-gray-100">
                        <span class="text-gray-600">❤️ CV Benefit:</span>
                        <span class="font-bold ${cvColor}">${drug.cvBenefit.split('(')[0]}</span>
                    </div>
                </div>
                <div class="border-t pt-3">
                    <div class="text-xs text-gray-500 mb-2 font-medium">Key Trials:</div>
                    <div class="flex flex-wrap gap-1">${trialTags}</div>
                </div>
                <button class="w-full mt-4 py-2 bg-${cardColor}-600 text-white rounded-lg hover:bg-${cardColor}-700 font-semibold transition" onclick="event.stopPropagation(); openModal('${drug.name}')">View Full Profile</button>
            </div>
        `;
        container.innerHTML += cardHtml;
    });
}

function renderComparisonTable(drugs) {
    const tbody = document.getElementById('comparisonTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    const sortedDrugs = drugs.sort((a, b) => {
        if (a.agonist.includes('Triple') && !b.agonist.includes('Triple')) return -1;
        if (a.agonist.includes('Dual') && !b.agonist.includes('Dual') && !b.agonist.includes('Triple')) return -1;
        if (a.status === 'Approved' && b.status !== 'Approved') return -1;
        return 0;
    });

    sortedDrugs.forEach(drug => {
        const cvColor = drug.cvBenefit.includes('Proven') || drug.cvBenefit.includes('MACE') ? 'text-green-600' : (drug.cvBenefit.includes('Ongoing') ? 'text-blue-600' : 'text-gray-600');
        const weightText = drug.efficacy_profile.weight_max < 0 ? `${drug.efficacy_profile.weight_max}${drug.efficacy_profile.weight_units}` : drug.weightLoss;
        const hba1cText = drug.efficacy_profile.hba1c_max < 0 ? `${drug.efficacy_profile.hba1c_max}%` : drug.hba1c;
        
        let tierColor = 'text-gray-700';
        if (drug.coverage_tier.includes('Tier 1')) tierColor = 'text-green-600 font-semibold';
        else if (drug.coverage_tier.includes('Non-Preferred')) tierColor = 'text-red-600 font-semibold';

        const rowHtml = `
            <tr class="hover:bg-gray-50 transition">
                <td class="px-4 py-3 font-semibold">${drug.name}</td>
                <td class="px-4 py-3 text-xs text-gray-700 font-medium">${drug.agonist}</td>
                <td class="px-4 py-3 font-semibold">${hba1cText}</td>
                <td class="px-4 py-3 text-green-600 font-semibold">${weightText}</td>
                <td class="px-4 py-3 ${cvColor}">${drug.cvBenefit.replace(/ *\([^)]*\) */g, "")}</td>
                <td class="px-4 py-3">${drug.dosing}</td>
                <td class="px-4 py-3 text-xs text-gray-700">${drug.efficacy_profile.renal_adjustment.split('.')[0]}</td>
                <td class="px-4 py-3">${drug.efficacy_profile.t_half} days</td>
                <td class="px-4 py-3 ${tierColor}">${drug.coverage_tier}</td>
                <td class="px-4 py-3">${drug.cost.startsWith(') ? drug.cost : 'N/A'}</td>
            </tr>
        `;
        tbody.innerHTML += rowHtml;
    });
}

// --- INTERACTIVITY FUNCTIONS ---

let activeFilter = 'all';

function filterAndRenderDrugs() {
    const searchInput = document.getElementById('drugSearchInput');
    const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
    
    const filtered = drugData.filter(drug => {
        const matchesSearch = drug.name.toLowerCase().includes(searchTerm) || 
                              drug.brands.toLowerCase().includes(searchTerm) || 
                              drug.manufacturer.toLowerCase().includes(searchTerm);
        
        let drugType;
        if (drug.agonist.includes('Triple')) {
            drugType = 'Triple Agonist';
        } else if (drug.agonist.includes('Dual')) {
            drugType = 'Dual Agonist';
        } else {
            drugType = 'GLP-1 RA';
        }
        
        const matchesFilter = activeFilter === 'all' || drugType === activeFilter;

        return matchesSearch && matchesFilter;
    });

    renderDrugCards(filtered);
}

// Event listeners setup
function setupEventListeners() {
    // Filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            activeFilter = e.target.getAttribute('data-filter');
            
            filterButtons.forEach(btn => {
                btn.classList.remove('bg-blue-100', 'text-blue-800');
                btn.classList.add('bg-gray-100', 'text-gray-700');
            });
            e.target.classList.remove('bg-gray-100', 'text-gray-700');
            e.target.classList.add('bg-blue-100', 'text-blue-800');

            filterAndRenderDrugs();
        });
    });

    // Search input
    const searchInput = document.getElementById('drugSearchInput');
    if (searchInput) {
        searchInput.addEventListener('input', filterAndRenderDrugs);
    }

    // Dosing calculator
    const drugSelect = document.getElementById('drugSelect');
    if (drugSelect) {
        drugSelect.addEventListener('change', updateDosingSchedule);
    }

    // Scenario filters
    const goalFilter = document.getElementById('goalFilter');
    const comorbidityFilter = document.getElementById('comorbidityFilter');
    const toleranceFilter = document.getElementById('toleranceFilter');
    
    if (goalFilter) goalFilter.addEventListener('change', filterScenarios);
    if (comorbidityFilter) comorbidityFilter.addEventListener('change', filterScenarios);
    if (toleranceFilter) toleranceFilter.addEventListener('change', filterScenarios);
}

// Dosing Calculator
function updateDosingSchedule() {
    const selectedDrug = document.getElementById('drugSelect').value;
    const scheduleContent = document.getElementById('scheduleContent');
    const durationWrapper = document.getElementById('durationWrapper');
    const durationDays = document.getElementById('durationDays');
    
    if (!scheduleContent || !durationWrapper || !durationDays) return;

    scheduleContent.innerHTML = '';
    durationWrapper.classList.add('hidden');
    durationDays.textContent = 'N/A';

    let schedule = '';
    let totalWeeks = 0;

    switch(selectedDrug) {
        case 'Semaglutide':
            schedule = `
                <div class="text-left space-y-2">
                    <h4 class="font-bold text-lg mb-2 text-blue-300">Semaglutide (Wegovy SC) Titration:</h4>
                    <div class="grid grid-cols-2 gap-x-4">
                        <p>Weeks 1-4: <span class="font-bold">0.25 mg</span></p>
                        <p>Weeks 5-8: <span class="font-bold">0.5 mg</span></p>
                        <p>Weeks 9-12: <span class="font-bold">1.0 mg</span></p>
                        <p>Weeks 13-16: <span class="font-bold">1.7 mg</span></p>
                    </div>
                    <p class="font-extrabold text-lg mt-3 text-center">Maintenance: <span class="text-green-400">2.4 mg (Wk 17+)</span></p>
                </div>
            `;
            totalWeeks = 16;
            break;
        case 'Tirzepatide':
            schedule = `
                <div class="text-left space-y-2">
                    <h4 class="font-bold text-lg mb-2 text-purple-300">Tirzepatide (Mounjaro/Zepbound) Titration:</h4>
                    <div class="grid grid-cols-2 gap-x-4">
                        <p>Weeks 1-4: <span class="font-bold">2.5 mg</span></p>
                        <p>Weeks 5-8: <span class="font-bold">5.0 mg</span></p>
                        <p>Weeks 9-12: <span class="font-bold">7.5 mg</span></p>
                        <p>Weeks 13-16: <span class="font-bold">10.0 mg</span></p>
                        <p>Weeks 17-20: <span class="font-bold">12.5 mg</span></p>
                    </div>
                    <p class="font-extrabold text-lg mt-3 text-center">Max Dose: <span class="text-green-400">15.0 mg (Optional)</span></p>
                </div>
            `;
            totalWeeks = 20;
            break;
        case 'Liraglutide':
            schedule = `
                <div class="text-left space-y-2">
                    <h4 class="font-bold text-lg mb-2 text-green-300">Liraglutide (Saxenda SC) Titration (Daily):</h4>
                    <div class="grid grid-cols-2 gap-x-4">
                        <p>Week 1: <span class="font-bold">0.6 mg</span></p>
                        <p>Week 2: <span class="font-bold">1.2 mg</span></p>
                        <p>Week 3: <span class="font-bold">1.8 mg</span></p>
                        <p>Week 4: <span class="font-bold">2.4 mg</span></p>
                    </div>
                    <p class="font-extrabold text-lg mt-3 text-center">Maintenance: <span class="text-green-400">3.0 mg (Week 5+)</span></p>
                </div>
            `;
            totalWeeks = 5;
            break;
        case 'Dulaglutide':
            schedule = `
                <div class="text-left space-y-2">
                    <h4 class="font-bold text-lg mb-2 text-gray-300">Dulaglutide (Trulicity SC) Titration:</h4>
                    <div class="grid grid-cols-2 gap-x-4">
                        <p>Initial: <span class="font-bold">0.75 mg</span></p>
                        <p>Step 1 (If needed): <span class="font-bold">1.5 mg</span></p>
                        <p>Step 2 (If needed): <span class="font-bold">3.0 mg</span></p>
                    </div>
                    <p class="font-extrabold text-lg mt-3 text-center">Max Dose: <span class="text-green-400">4.5 mg (Optional)</span></p>
                </div>
            `;
            totalWeeks = 4;
            break;
        default:
            scheduleContent.innerHTML = '<p class="text-sm opacity-70">Titration schedule will appear here after selection.</p>';
            return;
    }

    scheduleContent.innerHTML = schedule;
    
    if (totalWeeks > 0) {
        durationWrapper.classList.remove('hidden');
        durationDays.textContent = `${totalWeeks} weeks`;
    }
}

// BMI Calculator
function calculateBMI() {
    const unit = document.getElementById('unitSelect')?.value;
    const weight = parseFloat(document.getElementById('weightInput')?.value);
    const height = parseFloat(document.getElementById('heightInput')?.value);
    const bmiDisplay = document.getElementById('bmiDisplay');
    
    if (!bmiDisplay || isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
        if (bmiDisplay) bmiDisplay.textContent = 'N/A';
        return;
    }

    let calculatedBMI;
    if (unit === 'metric') {
        const heightInMeters = height / 100;
        calculatedBMI = weight / (heightInMeters * heightInMeters);
    } else {
        calculatedBMI = (weight / (height * height)) * 703;
    }

    const formattedBMI = calculatedBMI.toFixed(1);
    bmiDisplay.textContent = formattedBMI;

    checkEligibility(formattedBMI);
}

function updateUnitLabels() {
    const unit = document.getElementById('unitSelect')?.value;
    if (!unit) return;
    
    const isMetric = unit === 'metric';

    // BMI Calculator Labels
    const weightLabel = document.getElementById('weightLabel');
    const heightLabel = document.getElementById('heightLabel');
    const weightInput = document.getElementById('weightInput');
    const heightInput = document.getElementById('heightInput');
    
    if (weightLabel) weightLabel.textContent = isMetric ? 'Weight (kg):' : 'Weight (lbs):';
    if (heightLabel) heightLabel.textContent = isMetric ? 'Height (cm):' : 'Height (in):';
    if (weightInput) weightInput.placeholder = isMetric ? 'e.g., 90' : 'e.g., 198';
    if (heightInput) heightInput.placeholder = isMetric ? 'e.g., 175' : 'e.g., 69';

    // Weight Tracker Labels
    const startWeightLabel = document.getElementById('startWeightLabel');
    const currentWeightLabel = document.getElementById('currentWeightLabel');
    const trackerHeightLabel = document.getElementById('trackerHeightLabel');
    const startWeightInput = document.getElementById('startWeightInput');
    const currentWeightInput = document.getElementById('currentWeightInput');
    const trackerHeightInput = document.getElementById('trackerHeightInput');
    
    if (startWeightLabel) startWeightLabel.textContent = isMetric ? 'Starting Weight (kg):' : 'Starting Weight (lbs):';
    if (currentWeightLabel) currentWeightLabel.textContent = isMetric ? 'Current Weight (kg):' : 'Current Weight (lbs):';
    if (trackerHeightLabel) trackerHeightLabel.textContent = isMetric ? 'Height (cm):' : 'Height (in):';
    
    if (startWeightInput) startWeightInput.placeholder = isMetric ? 'e.g., 100' : 'e.g., 220';
    if (currentWeightInput) currentWeightInput.placeholder = isMetric ? 'e.g., 90' : 'e.g., 198';
    if (trackerHeightInput) trackerHeightInput.placeholder = isMetric ? 'e.g., 175' : 'e.g., 69';

    // Reset displays
    const weightLostDisplay = document.getElementById('weightLostDisplay');
    const twlDisplay = document.getElementById('twlDisplay');
    const ewlDisplay = document.getElementById('ewlDisplay');
    
    if (weightLostDisplay) weightLostDisplay.textContent = 'N/A';
    if (twlDisplay) twlDisplay.textContent = 'N/A';
    if (ewlDisplay) ewlDisplay.textContent = 'N/A';
}

// Eligibility Checker
function checkEligibility(calculatedBMI = null) {
    const bmiString = calculatedBMI !== null ? calculatedBMI : document.getElementById('bmiDisplay')?.textContent;
    const bmi = parseFloat(bmiString);

    const hasT2D = document.getElementById('t2dSelect')?.value === 'yes';
    const hasComorbidity = document.getElementById('comorbiditySelect')?.value === 'yes';
    const resultsDiv = document.getElementById('eligibilityResults');
    
    if (!resultsDiv || isNaN(bmi) || bmiString === 'N/A') {
        if (resultsDiv) {
            resultsDiv.className = 'mt-4 p-4 border border-dashed rounded-lg bg-green-50 text-gray-800';
            resultsDiv.innerHTML = '<p class="font-bold">Enter patient details and BMI above to check approved indications.</p>';
        }
        return;
    }

    if (bmi < 18.5) {
        resultsDiv.className = 'mt-4 p-4 rounded-lg bg-red-100 border border-red-300 text-red-900';
        resultsDiv.innerHTML = '<p class="font-bold text-lg mb-2">Patient is Underweight (BMI < 18.5).</p><p class="text-sm">GLP-1 RAs are not indicated. Prioritize nutrition assessment and weight gain.</p>';
        return;
    }

    let approvedDrugs = [];

    drugData.forEach(drug => {
        if (drug.eligibility.t2d_approved && hasT2D) {
            approvedDrugs.push({ ...drug, reason: "Approved for Type 2 Diabetes." });
        } 
        else if (drug.eligibility.obesity_approved && !hasT2D) {
            const eligibilityCriteria = drug.eligibility;
            
            if (bmi >= eligibilityCriteria.min_bmi_obesity) {
                approvedDrugs.push({ ...drug, reason: `Meets BMI ≥ ${eligibilityCriteria.min_bmi_obesity} criteria for obesity.` });
            } else if (bmi >= eligibilityCriteria.min_bmi_overweight_comorbidity && hasComorbidity) {
                approvedDrugs.push({ ...drug, reason: `Meets BMI ≥ ${eligibilityCriteria.min_bmi_overweight_comorbidity} criteria with comorbidity.` });
            }
        }
    });
    
    let resultHtml = '';
    if (approvedDrugs.length > 0) {
        resultsDiv.className = 'mt-4 p-4 rounded-lg bg-green-100 border border-green-300 text-green-900';
        resultHtml = '<h4 class="font-bold text-lg mb-2">Patient is Eligible for:</h4>';
        resultHtml += '<ul class="list-disc ml-5 space-y-1">';
        
        const uniqueDrugs = approvedDrugs.reduce((acc, current) => {
            if (!acc.some(d => d.name === current.name)) {
                acc.push(current);
            }
            return acc;
        }, []);

        uniqueDrugs.forEach(drug => {
            resultHtml += `<li><span class="font-semibold">${drug.name} (${drug.brands.split(' / ')[0]})</span>: ${drug.reason}</li>`;
        });

        resultHtml += '</ul>';
    } else {
        resultsDiv.className = 'mt-4 p-4 rounded-lg bg-red-100 border border-red-300 text-red-900';
        resultHtml = '<p class="font-bold text-lg mb-2">Patient is NOT currently eligible for chronic weight management or T2D treatment with approved GLP-1 RAs.</p>';
        resultHtml += `<p class="text-sm">Current BMI: ${bmiString}. Check local guidelines for other treatments.</p>`;
    }

    resultsDiv.innerHTML = resultHtml;
}

// Weight Loss Progress Calculator
function calculateWeightLossProgress() {
    const unit = document.getElementById('unitSelect')?.value;
    const startWeight = parseFloat(document.getElementById('startWeightInput')?.value);
    const currentWeight = parseFloat(document.getElementById('currentWeightInput')?.value);
    const height = parseFloat(document.getElementById('trackerHeightInput')?.value);

    const weightLostDisplay = document.getElementById('weightLostDisplay');
    const twlDisplay = document.getElementById('twlDisplay');
    const ewlDisplay = document.getElementById('ewlDisplay');

    if (!weightLostDisplay || !twlDisplay || !ewlDisplay) return;

    weightLostDisplay.textContent = 'N/A';
    twlDisplay.textContent = 'N/A';
    ewlDisplay.textContent = 'N/A';

    if (isNaN(startWeight) || isNaN(currentWeight) || isNaN(height) || startWeight <= 0 || currentWeight <= 0 || height <= 0 || currentWeight >= startWeight) {
        return;
    }

    let weightLost = startWeight - currentWeight;
    let unitText = unit === 'metric' ? 'kg' : 'lbs';

    weightLostDisplay.textContent = `${weightLost.toFixed(1)} ${unitText}`;
    
    const percentTWL = (weightLost / startWeight) * 100;
    twlDisplay.textContent = `${percentTWL.toFixed(1)} %`;

    let IBW;
    
    if (unit === 'metric') {
        const heightInInches = height / 2.54;
        const heightOver5ft = Math.max(0, heightInInches - 60);
        IBW = 50 + (2.3 * heightOver5ft);
    } else {
        const heightOver5ft = Math.max(0, height - 60);
        IBW = 106 + (6 * heightOver5ft);
    }
    
    const EW = startWeight - IBW;
    
    if (EW <= 0) {
        ewlDisplay.textContent = `N/A`;
        ewlDisplay.classList.remove('text-purple-900');
        ewlDisplay.classList.add('text-gray-500');
        return;
    }
    
    const percentEWL = (weightLost / EW) * 100;
    ewlDisplay.textContent = `${percentEWL.toFixed(1)} %`;
    ewlDisplay.classList.remove('text-gray-500');
    ewlDisplay.classList.add('text-purple-900');
}

// Cost Calculator
function calculateCost() {
    const drugName = document.getElementById('costDrugSelect')?.value;
    const tier = document.getElementById('insuranceTier')?.value;
    const deductibleMet = document.getElementById('deductibleMet')?.value;
    const resultsDiv = document.getElementById('costResults');
    
    if (!resultsDiv || !drugName || !tier) {
        if (resultsDiv) {
            resultsDiv.className = 'mt-4 p-4 rounded-lg bg-red-100 border border-red-300 text-red-900';
            resultsDiv.innerHTML = '<p class="font-bold">⚠️ Please select a drug and an insurance tier.</p>';
        }
        return;
    }

    const drug = drugData.find(d => d.name === drugName);
    if (!drug || drug.status !== 'Approved') {
        resultsDiv.className = 'mt-4 p-4 rounded-lg bg-gray-100 border border-gray-300 text-gray-700';
        resultsDiv.innerHTML = '<p class="font-bold">This drug is not yet approved or cost data is unavailable (Pipeline).</p>';
        return;
    }

    const tierMap = {
        'Tier 1': 'tier1',
        'Tier 2': 'tier2',
        'Tier 3': 'tier3'
    };
    const tierKey = tierMap[tier];
    const costEstimate = drug.cost_access[tierKey];
    const fullListPrice = parseFloat(drug.cost.replace(', '').replace(',', ''));
    
    let finalCost = 0;
    let note = '';

    if (deductibleMet === 'yes') {
        finalCost = costEstimate;
        note = `**Co-pay (Deductible Met):** Your cost is the set co-pay for a ${tier} drug.`;
    } else {
        finalCost = fullListPrice;
        note = `**Before Deductible:** Your plan likely requires you to pay the negotiated price (${fullListPrice.toLocaleString()}) until your annual deductible is met. Savings cards may reduce this.`;
    }
    
    resultsDiv.className = 'mt-4 p-4 rounded-lg bg-green-100 border border-green-300 text-green-900';
    resultsDiv.innerHTML = `
        <h4 class="text-xl font-bold mb-2">Estimated Patient Cost (Monthly)</h4>
        <div class="text-4xl font-extrabold text-green-700 mb-3">${finalCost.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}</div>
        <p class="text-sm font-semibold">${note}</p>
        <p class="text-xs text-gray-600 mt-2">**Plan Coverage:** ${drug.coverage_tier}. <span class="font-bold">Savings programs can further reduce this cost.</span></p>
    `;
}

// Side Effect Comparison
function compareSideEffects() {
    const drugName1 = document.getElementById('drugCompare1')?.value;
    const drugName2 = document.getElementById('drugCompare2')?.value;
    const resultsDiv = document.getElementById('sideEffectCompareResults');

    if (!resultsDiv) return;

    if (!drugName1 || !drugName2) {
        resultsDiv.classList.remove('hidden');
        resultsDiv.className = 'mt-4 p-4 rounded-lg bg-red-100 border border-red-300 text-red-900';
        resultsDiv.innerHTML = '<p class="font-bold">⚠️ Please select two different drugs to compare.</p>';
        return;
    }
    
    if (drugName1 === drugName2) {
        resultsDiv.classList.remove('hidden');
        resultsDiv.className = 'mt-4 p-4 rounded-lg bg-red-100 border border-red-300 text-red-900';
        resultsDiv.innerHTML = '<p class="font-bold">⚠️ Please select two different drugs for comparison.</p>';
        return;
    }

    const drug1 = drugData.find(d => d.name === drugName1);
    const drug2 = drugData.find(d => d.name === drugName2);

    const allSideEffects = [...new Set([
        ...drug1.sideEffects.map(se => se.name), 
        ...drug2.sideEffects.map(se => se.name)
    ])];

    const sideEffectRows = allSideEffects.map(seName => {
        const se1 = drug1.sideEffects.find(se => se.name === seName);
        const se2 = drug2.sideEffects.find(se => se.name === seName);

        const incidence1 = se1 ? se1.incidence : 'N/A';
        const management1 = se1 ? se1.management : 'Not a primary reported adverse event.';
        
        const incidence2 = se2 ? se2.incidence : 'N/A';
        const management2 = se2 ? se2.management : 'Not a primary reported adverse event.';

        const isKeyDifference = (se1 && se2 && se1.incidence2 !== se2.incidence2) || (!se1 || !se2);
        const rowClass = isKeyDifference ? 'bg-yellow-50/50 border-y' : 'border-y border-gray-100';

        return `
            <tr class="${rowClass}">
                <td class="px-4 py-3 font-bold text-gray-800 border-r">${seName}</td>
                
                <td class="px-4 py-3 border-r">
                    <div class="font-semibold text-red-700">${incidence1}</div>
                    <div class="text-xs text-gray-600">${management1}</div>
                </td>
                
                <td class="px-4 py-3">
                    <div class="font-semibold text-red-700">${incidence2}</div>
                    <div class="text-xs text-gray-600">${management2}</div>
                </td>
            </tr>
        `;
    }).join('');

    resultsDiv.className = 'mt-4 rounded-xl shadow-inner overflow-x-auto';
    resultsDiv.classList.remove('hidden', 'bg-red-100', 'bg-red-50');
    resultsDiv.innerHTML = `
        <h4 class="text-xl font-extrabold p-4 bg-gray-50 border-b text-gray-900">${drug1.name} vs. ${drug2.name} Profile</h4>
        <table class="w-full text-sm min-w-[700px]">
            <thead class="bg-gray-100 text-xs uppercase text-gray-600">
                <tr>
                    <th class="w-1/4 px-4 py-3 text-left border-r">Side Effect</th>
                    <th class="w-3/8 px-4 py-3 text-left border-r">${drug1.name} (Incidence / Mgmt.)</th>
                    <th class="w-3/8 px-4 py-3 text-left">${drug2.name} (Incidence / Mgmt.)</th>
                </tr>
            </thead>
            <tbody class="divide-y">${sideEffectRows}</tbody>
        </table>
    `;
}

// High Risk Guidance Filter
function filterHighRiskGuidance() {
    const filter = document.getElementById('highRiskFilter')?.value;
    const container = document.getElementById('highRiskGuidanceContainer');
    
    if (!container) return;
    
    container.innerHTML = '';

    const filteredGuidance = highRiskGuidanceData.filter(item => 
        filter === 'all' || item.category === filter
    );

    filteredGuidance.forEach(item => {
        const cardHtml = `
            <div class="p-4 rounded-lg ${item.caution ? 'bg-red-50 border border-red-200' : 'bg-yellow-50 border border-yellow-200'}">
                <h4 class="font-bold text-lg ${item.caution ? 'text-red-700' : 'text-yellow-800'} mb-1 flex items-center">
                    <span class="mr-2">${item.caution ? '🛑' : '⚠️'}</span> ${item.title}
                </h4>
                <p class="text-sm text-gray-700">${item.advice}</p>
            </div>
        `;
        container.innerHTML += cardHtml;
    });
}

// Scenario Filtering
function filterScenarios() {
    const goal = document.getElementById('goalFilter')?.value;
    const comorbidity = document.getElementById('comorbidityFilter')?.value;
    const tolerance = document.getElementById('toleranceFilter')?.value;

    const filteredCardsContainer = document.getElementById('filteredScenarioCards');
    if (!filteredCardsContainer) return;

    if (goal === 'all' && comorbidity === 'all' && tolerance === 'all') {
        filteredCardsContainer.innerHTML = '<p class="text-gray-600 text-sm col-span-full p-4 bg-gray-50 rounded-lg">Select a combination of criteria above to see the best-suited medications.</p>';
        return;
    }

    const filtered = drugData.filter(drug => {
        const matchesGoal = goal === 'all' || drug.scenario_tags.goal.includes(goal);
        const matchesComorbidity = comorbidity === 'all' || drug.scenario_tags.comorbidity.includes(comorbidity);
        
        let matchesTolerance = true;
        if (tolerance === 'low_intolerance') {
            matchesTolerance = drug.name.includes('Liraglutide') || drug.name.includes('Dulaglutide') || drug.name.includes('Oral Semaglutide') || drug.name.includes('Lixisenatide');
        } else if (tolerance === 'high_tolerance') {
            matchesTolerance = drug.name.includes('Tirzepatide') || drug.name.includes('Semaglutide') || drug.name.includes('Retatrutide') || drug.name.includes('Dulaglutide');
        }

        return matchesGoal && matchesComorbidity && matchesTolerance;
    });

    renderDrugCards(filtered, 'filteredScenarioCards');
}

// Populate Cost Selector
function populateCostSelector() {
    const select = document.getElementById('costDrugSelect');
    const selectCompare1 = document.getElementById('drugCompare1');
    const selectCompare2 = document.getElementById('drugCompare2');
    
    if (!select) return;
    
    drugData.forEach(drug => {
        if (drug.status === 'Approved') {
            const option1 = document.createElement('option');
            option1.value = drug.name;
            option1.textContent = `${drug.name} (${drug.brands.split(' / ')[0]})`;
            select.appendChild(option1);

            if (selectCompare1) {
                const option2 = option1.cloneNode(true);
                selectCompare1.appendChild(option2);
            }

            if (selectCompare2) {
                const option3 = option1.cloneNode(true);
                selectCompare2.appendChild(option3);
            }
        }
    });
}

// Modal Functions
function openModal(drugName) {
    const drug = drugData.find(d => d.name === drugName);
    if (!drug) return;

    document.getElementById('modalTitle').textContent = `${drug.name} Full Profile`;
    document.getElementById('modalBrand').textContent = drug.brands;
    document.getElementById('modalManufacturer').textContent = drug.manufacturer;
    document.getElementById('modalIndications').textContent = drug.indications;
    document.getElementById('modalAgonist').textContent = drug.agonist;
    document.getElementById('modalWeightLoss').textContent = drug.weightLoss;
    document.getElementById('modalCVBenefit').textContent = drug.cvBenefit;
    
    const profileContainer = document.getElementById('modalProfile');
    const p = drug.efficacy_profile;
    
    profileContainer.innerHTML = `
        <div>
            <h4 class="font-semibold text-gray-800">Drug Class & MOA:</h4>
            <p class="text-xs text-gray-600">${p.pharmacodynamics}</p>
        </div>
        <div>
            <h4 class="font-semibold text-gray-800">Half-Life (T½):</h4>
            <p class="text-xs text-gray-600">${p.t_half} days</p>
        </div>
        <div>
            <h4 class="font-semibold text-gray-800">Renal Impairment:</h4>
            <p class="text-xs text-red-700">${p.renal_adjustment}</p>
        </div>
        <div>
            <h4 class="font-semibold text-gray-800">Hepatic Impairment:</h4>
            <p class="text-xs text-orange-700">${p.hepatic_adjustment}</p>
        </div>
    `;

    document.getElementById('modalAdminAdvice').innerHTML = drug.adminAdvice;

    const bbwContainer = document.getElementById('modalBBWContainer');
    const bbwDetail = document.getElementById('modalBBWDetail');
    if (drug.bbwDetail) {
        bbwDetail.textContent = drug.bbwDetail;
        bbwContainer.classList.remove('hidden');
    } else {
        bbwContainer.classList.add('hidden');
    }

    const contraindicationsContainer = document.getElementById('modalContraindications');
    contraindicationsContainer.innerHTML = drug.contraindications.map(c => `
        <div class="flex items-start gap-2">
            <span class="text-red-500 font-bold flex-shrink-0">🚫</span>
            <p class="text-sm text-gray-700 font-semibold">${c}</p>
        </div>
    `).join('');

    document.getElementById('modalDDIAdvice').textContent = drug.ddi_notes;
    
    const sideEffectsContainer = document.getElementById('modalSideEffects');
    sideEffectsContainer.innerHTML = drug.sideEffects.map(se => `
        <div class="p-3 bg-gray-50 border border-gray-200 rounded-lg">
            <h4 class="font-bold text-sm text-red-700">${se.name} <span class="font-normal text-xs text-gray-500">(${se.incidence})</span></h4>
            <p class="text-xs text-gray-700 mt-1"><strong>Management:</strong> ${se.management}</p>
        </div>
    `).join('');

    const supportContainer = document.getElementById('modalSupport');
    supportContainer.innerHTML = drug.supportPrograms.map(sp => `
        <div class="flex items-start gap-2">
            <span class="text-blue-600 font-bold flex-shrink-0">💰</span>
            <div>
                <h4 class="font-bold text-gray-900">${sp.name} <span class="text-xs text-gray-500">(${drug.cost})</span></h4>
                <p class="text-xs text-gray-700">${sp.detail}</p>
            </div>
        </div>
    `).join('');

    const trialsContainer = document.getElementById('modalTrials');
    trialsContainer.innerHTML = drug.trials.map(trial => `
        <div class="p-4 border-l-4 border-blue-500 rounded-lg bg-blue-50 shadow-sm">
            <h4 class="font-extrabold text-base text-blue-900 mb-1">${trial.name}</h4>
            <p class="text-sm text-gray-700 mb-2">${trial.description}</p>
            <div class="mt-2 text-sm border-t pt-2">
                <p class="font-semibold text-gray-700">Primary Result:</p>
                <p class="text-green-700 font-bold">${trial.result}</p>
            </div>
        </div>
    `).join('');
    
    const modal = document.getElementById('drugModal');
    const modalContent = document.getElementById('modalContent');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    setTimeout(() => {
        modalContent.classList.remove('scale-95', 'opacity-0');
        modalContent.classList.add('scale-100', 'opacity-100');
    }, 10);
}

function closeModal() {
    const modal = document.getElementById('drugModal');
    const modalContent = document.getElementById('modalContent');

    if (!modal || !modalContent) return;

    modalContent.classList.remove('scale-100', 'opacity-100');
    modalContent.classList.add('scale-95', 'opacity-0');
    setTimeout(() => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }, 300);
}

// Initialize on page load
window.onload = function() {
    renderDrugCards(drugData);
    renderComparisonTable(drugData);
    populateCostSelector();
    filterHighRiskGuidance();
    updateUnitLabels();
    setupEventListeners();
    
    const allBtn = document.querySelector('.filter-btn[data-filter="all"]');
    if (allBtn) {
        allBtn.classList.remove('bg-gray-100', 'text-gray-700');
        allBtn.classList.add('bg-blue-100', 'text-blue-800');
    }
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    filterScenarios();
    
    const drugModal = document.getElementById('drugModal');
    if (drugModal) {
        drugModal.addEventListener('click', (e) => {
            if (e.target.id === 'drugModal') {
                closeModal();
            }
        });
    }
};
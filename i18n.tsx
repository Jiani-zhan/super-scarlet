import React, { createContext, useContext, useState, useEffect } from "react";

export type Lang = "en" | "zh";

const en = {
  /* toggle label shown on the button */
  toggle: "中文",

  /* ── Back button ── */
  back: "← Back",

  /* ── Navigation entries ── */
  nav_home_label: "Home",
  nav_about_sublabel: "MY JOURNEY",
  nav_about_label: "My Journey",
  nav_about_desc: "From music and marketing to AI",

  nav_brand_sublabel: "AI & AUTOMATION",
  nav_brand_label: "AI & Automation",
  nav_brand_desc: "Business workflows · Implementation · Operations",

  nav_ai_sublabel: "PROJECTS",
  nav_ai_label: "My Projects",
  nav_ai_desc: "Academic projects · Vibe coding",

  nav_creative_sublabel: "SELECTED WORK",
  nav_creative_label: "Marketing & Music",
  nav_creative_desc: "Campaigns · Music",
  inner_nav_aria: "Section navigation",

  /* ── Homepage ── */
  home_positioning: "AI Implementation & Workflow Automation",
  home_bio:
    "I turn repetitive business tasks into useful tools and workflows. With a background in music and marketing, I now explore how AI can make everyday work better.",

  /* ── About ── */
  about_overview_heading: "From music and marketing to AI implementation.",
  about_intro: "My background is in music business and marketing. At NYU, I focused on understanding audiences and communicating creative ideas. During a supply chain internship in summer 2026, I helped automate inspection reports using AI and independently built a tool for menu operations. Seeing these tools reduce the team’s repetitive work led me to pursue practical applications of AI. While pursuing an MPS in Management at Cornell, I continue exploring how AI can fit into business workflows to make everyday work more efficient. I also use AI-assisted coding to build small products, learning through practice what these tools can do and where their limits lie. From supply chain operations to marketing, I hope to turn my understanding of business needs into concrete improvements that make AI useful in everyday work.",
  about_avatar_alt: "Scarlet's illustrated avatar with hands gently folded.",
  about_education_label: "Education",
  about_cornell_expected: "Expected May 2027",
  about_story_title: "Personal Story",
  about_story_subtitle: "For those who'd like to know the story behind this shift.",
  about_story_p1:
    "In the summer of 2025, my grandmother died unexpectedly in a car accident. For more than half a year afterward, I struggled with the pain of losing her.",
  about_story_p2:
    "At the time, I was studying Music Business in New York. My life was filled with music, art, and reading and thinking about philosophy. I kept returning to questions of rebirth, reincarnation, the meaning of life, and Epicurus's view of death: if both body and soul eventually dissolve, what does a person's existence really mean?",
  about_story_p4:
    "My supply chain internship in summer 2026 brought that wish into my work. I collaborated with engineers on a report automation workflow and independently built a tool for menu operations. What stayed with me was seeing something I had helped create save other people time and effort. The work made a difference I could see.",
  about_story_p5:
    "That is where my interest in AI became personal. I had felt so small in the face of things I could not change. Now, I was discovering tools that could help me turn an idea into something useful, solve one concrete problem, and try the next. AI expanded my sense of what I might be able to do.",
  about_story_p6:
    "Today, I continue exploring workflow automation and use AI-assisted coding to build websites, small games, and product prototypes.",
  about_story_p7:
    "I want to keep exploring and building, gradually turning the helplessness I once felt into the ability to make a difference. Even solving one small problem or making someone's day a little easier is worth the effort.",
  about_story_p8:
    "Let's start with what we can do, for ourselves and for the people around us.",
  about_story_opening_p3:
    "Many nights, I lay in bed turning these unanswered questions over and over, still unable to sleep at four in the morning. I had hoped to find comfort in music, art, and philosophy, but found that the more I dwelled on these questions, the more painful it became.",
  about_story_opening_p4:
    "Gradually, I began shifting my attention from questions I could not answer to things I could do with my own hands. Fixing a pipe. Replacing a light bulb. Making something broken at home work again. These small acts could not take away the grief, but they made a real difference in my daily life. I began to feel that change could start with my own hands, even if it was only one small step.",

  about_cornell: "Cornell University",
  about_cornell_degree: "MPS in Management",
  about_cornell_years: "Aug 2026–May 2027",
  about_nyu: "New York University",
  about_nyu_degree: "B.M. in Music Business",
  about_nyu_minor: "GPA 3.8",
  about_nyu_years: "Jan 2023–May 2026",

  /* ── Work ── */
  work_title_1: "MARKETING",
  work_title_2: "& CREATIVE",
  work_desc: "Selected campaign, audience, music, and creative work from my marketing experience.",
  creative_landing_title_1: "MARKETING",
  creative_landing_title_2: "& MUSIC",
  creative_landing_subtitle: "Campaigns · Music",
  label_what_i_did: "What I Did",
  label_what_i_learned: "What I Learned",
  label_impact: "Impact",
  label_media_coverage: "Media Coverage",
  label_campaign_assets: "Campaign Assets",
  label_marketing_intern: "Marketing Intern",
  label_professional_experience: "Professional Experience",
  label_problem: "Problem",
  label_solution: "Approach",
  label_outcome: "Outcome",
  label_reflection: "Reflection",
  label_my_perspective: "My Perspective",

  kent_city: "Shanghai",
  kent_company: "Kent Cultural Media",
  kent_title: "2nd KENT International Piano Showcase",
  kent_subtitle: "Brand Redesign · Campaign Coordination · Execution",
  kent_did_1:
    "Worked on brand redesign and marketing communications for the 2nd KENT International Piano Showcase, from visual materials to online content and on-site delivery.",
  kent_did_2:
    "Designed posters, stage backdrops, staff badges, and promotional materials. Coordinated with production and on-site teams and supported content across Xiaohongshu, WeChat, and Douyin.",
  kent_learned_1:
    "I learned to look beyond exposure and consider whether audiences could recognize the event and understand what made it distinct.",
  kent_learned_2:
    "Keeping visuals, stage materials, and online messaging consistent required clear communication with the people delivering each part.",
  kent_stat_1: "Mainstream Media Outlets",
  kent_stat_2: "Social Media Follower Growth",
  kent_stat_3: "Audience Engagement Increase",
  kent_stat_4: "Notable Partners",
  kent_gallery_1: "Main Poster",
  kent_gallery_2: "Judge Cards",
  kent_gallery_3: "Staff Badge",
  kent_gallery_4: "Live Stream Poster",
  kent_gallery_5: "Award Design",
  kent_gallery_6: "Vertical Banner",
  kent_gallery_7: "Venue Backdrop",
  kent_gallery_8: "Large Screen Display",

  theatr_city: "New York",
  theatr_subtitle: "Content Strategy · Community Ops · KOL Partnership",
  theatr_did_1:
    "At Theatr, a Broadway ticketing and content platform, I worked on Chinese content, Xiaohongshu and Instagram communities, and KOL partnerships.",
  theatr_did_2:
    "Created Broadway-related content, tracked reach and engagement in Excel, managed 500+ user interactions, and worked on a KOL original music video.",
  theatr_learned_1:
    "Working on organic community growth made me pay attention to the quality of conversations, not only follower counts.",
  theatr_learned_2:
    "Audience understanding mattered most when it helped us make content useful to people who genuinely cared about theater.",
  theatr_learned_3:
    "Active community members also helped shape how information was shared within the platform.",
  theatr_stat_1: "Xiaohongshu Likes & Saves",
  theatr_stat_2: "Instagram Community Size",
  theatr_stat_3: "KOL Video Views",
  theatr_stat_4: "New Community Members",
  theatr_platforms: "Platforms",
  theatr_video_label: "KOL Original Music Video",

  jambox_city: "New York",
  jambox_subtitle: "Email Marketing · Social Media Ops · Brand Promotion",
  jambox_did_1:
    "At Jambox Entertainment Studio, I worked on studio promotion, email campaigns using AWeber and Brevo, and content for Instagram, TikTok, and YouTube.",
  jambox_did_2:
    "I also supported recording sessions and promotional content involving producer Tony Moran and singer Deborah Cox.",
  jambox_learned_1:
    "Studio marketing taught me how much trust matters when musicians choose where and with whom to work.",
  jambox_learned_2:
    "Email campaigns gave me practice maintaining useful, consistent communication rather than relying on a single promotional message.",
  jambox_stat_1: "Email Open Rate",
  jambox_stat_2: "Email Subscribers",
  jambox_stat_3: "Instagram Followers",
  jambox_stat_4: "TikTok Top Video Views",
  jambox_platforms: "Platforms",
  jambox_link_website: "Official Website",
  jambox_gallery_1: "AWeber Campaign Data",
  jambox_gallery_2: "Subscriber List",
  jambox_gallery_3: "Email Content",
  jambox_gallery_4: "Instagram Profile",

  lightbox_close: "CLOSE ✕",

  /* ── AI Projects ── */
  ai_title_1: "AI &",
  ai_title_2: "AUTOMATION",
  builds_heading: "Selected Projects",
  builds_count_academic: "academic projects",
  builds_count_vibe: "AI-assisted builds",
  builds_academic_heading: "01 / Research & Analysis",
  builds_academic_subtitle: "Academic projects",
  ss_academic_label: "Academic Project",
  builds_vibe_heading: "02 / Vibe Coding / AI-Assisted Builds",
  builds_vibe_subtitle: "AI-assisted product prototypes and small games.",
  builds_open_project: "View Project",
  netflix_academic_label: "Independent Academic Project",
  netflix_tableau_label: "Tableau Data Visualization",
  netflix_project_title: "Netflix Catalog Analysis",
  netflix_card_summary: "An independent Tableau data-visualization project analyzing a historical Netflix catalog snapshot.",
  netflix_open_case: "View Project",
  netflix_close_case: "Close Netflix Catalog Analysis",
  netflix_question_label: "Question",
  netflix_question: "What patterns appear across formats, added years, production credits, categories, and ratings?",
  netflix_project_date: "Independently completed academic project · Systems & Analytics final Tableau project · Oct 18, 2026",
  netflix_my_work_label: "My Work",
  netflix_my_work: "I independently prepared separate title, country, and genre tables, split multi-value fields, and used COUNTD([show_id]) to avoid inflated title counts. I created the Tableau visualizations and written analysis.",
  netflix_findings_label: "Five analytical views",
  netflix_total_label: "Titles",
  netflix_movies: "Movies",
  netflix_shows: "TV shows",
  netflix_title_count: "Titles",
  netflix_added_title_count: "titles added",
  netflix_format_title: "Format split",
  netflix_format_question: "How many titles are movies and how many are TV shows?",
  netflix_format_subtitle: "Unique title counts · 8,807 titles in this snapshot",
  netflix_format_takeaway: "Movies account for 6,131 titles (69.6%); TV shows account for 2,676 (30.4%).",
  netflix_format_chart_aria: "Donut chart: 6,131 movies, 69.6 percent; 2,676 TV shows, 30.4 percent.",
  netflix_year_title: "Titles added by year",
  netflix_year_question: "How many titles were added in each year shown?",
  netflix_year_subtitle: "Title count by year · 2021 is partial through Sep 25",
  netflix_year_takeaway: "Counts peak in 2019 and 2020; 2021 is partial, and added-year counts are not net catalog growth.",
  netflix_year_chart_aria: "Line chart of title additions from 2008 to 2021. The year 2021 is partial through September 25.",
  netflix_year_values_aria: "Title additions by year, with counts for every year from 2008 through 2021.",
  netflix_country_title: "Top 10 production countries",
  netflix_country_question: "Which countries appear most often in production credits?",
  netflix_country_subtitle: "Production-country credits",
  netflix_country_chart_aria: "Top 10 production-country credit counts. Country counts can overlap because one title may list multiple countries.",
  netflix_country_takeaway: "The United States (3,690), India (1,046), and the United Kingdom (806) lead the displayed credits; these counts overlap.",
  netflix_country_credits: "Production credits",
  netflix_us: "United States",
  netflix_india: "India",
  netflix_uk: "United Kingdom",
  netflix_canada: "Canada",
  netflix_france: "France",
  netflix_japan: "Japan",
  netflix_spain: "Spain",
  netflix_south_korea: "South Korea",
  netflix_germany: "Germany",
  netflix_mexico: "Mexico",
  netflix_category_title: "Top 10 content categories",
  netflix_category_question: "Which categories appear most often in the catalog?",
  netflix_category_subtitle: "Category assignments",
  netflix_category_assignments: "category assignments",
  netflix_category_chart_aria: "Top 10 category assignment counts. A title can have multiple categories, so the counts overlap.",
  netflix_category_takeaway: "International Movies (2,752), Dramas (2,427), and Comedies (1,674) are the most frequent displayed categories; categories overlap.",
  netflix_cat_international_movies: "International Movies",
  netflix_cat_dramas: "Dramas",
  netflix_cat_comedies: "Comedies",
  netflix_cat_international_tv: "International TV Shows",
  netflix_cat_documentaries: "Documentaries",
  netflix_cat_action_adventure: "Action & Adventure",
  netflix_cat_tv_dramas: "TV Dramas",
  netflix_cat_independent_movies: "Independent Movies",
  netflix_cat_children_family: "Children & Family Movies",
  netflix_cat_romantic_movies: "Romantic Movies",
  netflix_rating_title: "Content ratings",
  netflix_rating_question: "How many titles appear under each listed rating?",
  netflix_rating_subtitle: "Title counts by rating · official rating codes are unchanged",
  netflix_rating_chart_aria: "Bar chart of title counts by content rating.",
  netflix_rating_takeaway: "TV-MA and TV-14 are the most frequent listed ratings. Seven titles have an Unknown rating.",
  netflix_unknown_rating: "Unknown",
  netflix_chart_caption: "Web visualizations recreated from my original Tableau workbook data.",
  netflix_source_note: "Source: the public Netflix Movies and TV Shows dataset by Shivam Bansal on Kaggle, a historical snapshot through Sep 25, 2021. It is not a current Netflix catalog.",
  netflix_interpretation_label: "What this suggests",
  netflix_interpretation: "The catalog was film-heavy, with production credits led by the U.S., India, and the U.K. These are patterns in catalog supply, not evidence of what audiences watched.",
  netflix_limitations: "This is descriptive catalog analysis, with no viewing-hours, subscriber, or title-cost data. Added-year counts are not net catalog growth and cannot establish audience popularity or ROI.",
  netflix_next_questions_label: "Next questions",
  netflix_next_questions: "Obtain viewing-hours and title-cost data, then compare multiple catalog snapshots before making content-investment recommendations.",
  netflix_method_label: "How I built it in Tableau",
  netflix_method_intro: "I independently completed the analysis with three separate data tables. Keeping title, country, and genre records separate prevented the multi-value country and genre lists from multiplying one another.",
  netflix_sources_label: "Separate source tables",
  netflix_source_titles: "Title records",
  netflix_source_countries: "Production-country records",
  netflix_source_genres: "Genre records",
  netflix_source_rows: "source rows",
  netflix_method_separation: "These row totals describe different tables, not unique-title totals to add together. Country and category counts overlap.",
  netflix_formula_count_label: "Count distinct titles",
  netflix_formula_count_purpose: "Count each show_id once, even when a title has multiple country or genre entries.",
  netflix_formula_year_label: "Extract the year added",
  netflix_formula_year_purpose: "Group date_added values into calendar-year cohorts for the year-added view.",
  netflix_method_filters: "I filtered missing added dates out of the year view and selected the country and category members shown in their rankings.",
  netflix_method_details: "Data cleanup and additional findings",
  netflix_data_preparation_label: "Data preparation",
  netflix_data_preparation: "I trimmed whitespace, standardized dates, corrected three duration values mistakenly entered in the rating field, and retained seven Unknown ratings.",
  netflix_missing_data: "The country table has 831 missing-country entries, excluded only from the country ranking. Ten titles with missing added dates were excluded from the year view.",
  netflix_workbook_label: "Workbook structure",
  netflix_workbook_detail: "I created five worksheets and composed them into eight narrative dashboards and a Tableau Story. The views cover format, year added, production countries, categories, and ratings.",
  netflix_more_findings_label: "Additional findings",
  netflix_genre_finding: "Top categories: International Movies 2,752; Dramas 2,427; Comedies 1,674. Category counts overlap.",
  netflix_rating_finding: "TV-MA (3,207) plus TV-14 (2,160) represents 60.9% of titles.",
  netflix_year_finding: "Titles added: 2019, 2,016; 2020, 1,879; 2021, 1,498 through Sep 25, 2021.",

  ss_year_tag: "2026 · New York · Academic Project",
  ss_desc:
    "A market strategy and research exploration using a Broadway adaptation of Hamilton to examine audience segments, pricing, demand scenarios, and go-to-market options.",
  ss_problem:
    "This project explored how research could make early market decisions for a live event more concrete, especially around audience interest, pricing, and distribution.",
  ss_solution:
    "I independently developed StageSignal Studio as a market strategy and research exploration. Using a Broadway adaptation of Hamilton as a case, I completed audience segmentation, pricing research, demand scenarios, and a recommendation memo.",
  ss_outcome_1: "Research scenario: projected revenue $23,862 and occupancy 97.9%",
  ss_outcome_2: "Research recommendation: $75 general admission",
  ss_outcome_3: "Research model R² 0.863 / 0.870",
  ss_outcome_4: "Research model sellout prediction accuracy 81.7%",
  ss_reflection:
    "The project helped me practice turning research into a clear recommendation. The analysis only mattered when I could explain what it meant for an audience and a real market decision.",
  ss_cta: "View Project",

  cm_desc:
    "A team-built talent-matching prototype exploring how emerging artists and music industry professionals might find each other.",
  cm_tag: "Team Project · Built with AI-assisted coding",
  cm_problem:
    "The prototype explored a familiar challenge in music: emerging artists and industry professionals often rely on personal networks and scattered submissions to connect.",
  cm_solution:
    "I co-designed Commence with three friends, focusing on product design and content direction. The team used AI-assisted coding to create and refine a talent-matching prototype.",
  cm_outcome:
    "The team completed a prototype and presented it at the NYU Entrepreneurship Lab. Feedback from mentor Rob Weitzner and industry practitioners helped us discuss the problem, potential users, and positioning.",
  cm_reflection_1:
    "Turning an industry observation into a product raised more questions than the original idea: why would users try it, and how could it earn their trust?",
  cm_reflection_2:
    "Feedback at the showcase helped us focus on the need behind the features and on existing ways people already solve the problem.",
  cm_reflection_3:
    "AI-assisted coding made it easier to build a prototype, but understanding the problem still required judgment and conversation.",
  cm_perspective:
    "I value a prototype as a way to make an idea concrete, gather feedback, and decide what is worth improving next.",
  cm_cta: "Open App",

  cq_tag: "Personal Project · Built with AI-assisted coding",
  cq_title: "Concert Queen",
  cq_desc:
    "An interactive game about music industry decisions, built to make contract concepts easier to explore through play.",
  cq_problem:
    "Music industry contract terms can be difficult for newcomers to understand when they only appear in legal or industry language.",
  cq_solution:
    "I used AI-assisted coding to build an interactive narrative game where players make decisions as a music manager and encounter contract concepts along the way.",
  cq_outcome_pre:
    "Informal testing with friends and classmates helped me refine how the game introduces concepts. It was a small exploration, not a measured learning study. ",
  cq_outcome_bold: "The focus was making unfamiliar decisions easier to understand.",
  cq_reflection_1:
    "Early versions used open-ended storylines and multiple endings. Feedback suggested the connection between choices and contract concepts was not always clear.",
  cq_reflection_2:
    "I moved toward a level-based structure with clearer goals and feedback.",
  cq_reflection_3_pre:
    "AI-assisted coding helped me test versions quickly. The harder part was deciding how to introduce information and respond to a player's choices. ",
  cq_reflection_3_bold:
    "Clear structure mattered more than adding complexity.",
  cq_cta: "Play the Game",

  food_tag: "BUSINESS PRACTICE · AI PRODUCT OPERATIONS · JUN–AUG 2026",
  food_title: "Test Report Workflow Automation",
  food_desc:
    "A supplier report workflow connecting collection, storage and classification, order matching, platform upload, and human review.",
  food_btn: "View Case Study",
  food_company: "SA | Food Supply Chain · AI Product Operations Intern · Jun–Aug 2026",
  food_stat_1_value: "17 staff-hours/day → ~10 min/day",
  food_stat_1_label: "Combined human work/day → review time/day",
  food_stat_2_value: "~70",
  food_stat_2_label: "Reports/day across nearly 100 supplier groups",
  food_stat_3_value: "10% → <2%",
  food_stat_3_label: "Monthly matching error rate",
  food_intro:
    "Two operations projects at SA | Food Supply Chain: a report workflow developed with two engineers and an Excel tool for menu operations.",
  food_project_1_title: "01 / Test Report Workflow Automation",
  food_project_1_context:
    "Nearly 100 supplier WeChat groups made daily report collection, order matching, and platform uploads labor-intensive.",
  food_project_1_role_step_1: "Mapped the workflow from report collection through platform upload.",
  food_project_1_role_step_2: "Translated operational needs into requirements and order-matching rules.",
  food_project_1_role_step_3: "Tested and iterated on the workflow, analyzed errors, and collaborated with two engineers.",
  food_project_1_solution:
    "Reports were stored and classified before matching to orders, preparation for platform upload, and human review.",
  food_project_1_outcome:
    "About 70 reports were processed each day across nearly 100 supplier groups. Daily human work shifted from about 17 combined staff-hours to roughly 10 minutes of human review. Monthly matching errors fell from about 10% to below 2%.",
  food_workflow_title: "Workflow illustration",
  food_workflow_note: "A process map, not an actual system screenshot.",
  food_workflow_step_1: "Collect reports from supplier groups",
  food_workflow_step_2: "Classify and store",
  food_workflow_step_3: "Match reports to orders",
  food_workflow_step_4: "Upload to the traceability platform",
  food_workflow_step_5: "Human review",
  food_technical_details: "Technical details",
  food_project_1_platform: "The workflow was developed with the Hermes agent platform.",
  food_project_1_effort:
    "Daily effort included about five hours of report collection, followed by two staff members each spending six hours matching reports to orders and uploading them.",
  food_project_2_title: "02 / Menu Operations Automation",
  food_project_2_context:
    "Across the full client portfolio, a three-person nutritionist team previously spent about three working days per week on repetitive preparation after menu design. The new figure is about 10 minutes of verification per client, a different scope.",
  food_project_2_role:
    "I independently mapped the process after human menu design and built an Excel automation tool. Nutritionists continue to design menus and enter daily A/B meal counts; the tool handles the calculations and operational outputs.",
  food_project_2_solution:
    "The inspected workbook has 10 worksheets, 5,789 formula cells, 1,131 weekly quote entries, and 322 nonempty recipe rows representing 316 unique dish names. These are workbook complexity metrics, not demo dataset sizes.",
  food_project_2_outcome:
    "After nutritionists enter menu selections and daily A/B meal counts, the tool expands ingredients, looks up prices, estimates purchasing quantities and costs, and prepares operational breakdowns, system upload data, and public menus. Reported verification takes about 10 minutes per client, which is not directly comparable with the prior portfolio-wide preparation time. Spreadsheet references need maintenance, and final outputs require human review.",
  food_reflection:
    "These projects taught me to start with the real workflow and its business requirements. Testing the details matters as much as choosing or building a tool.",
  food_label_context: "Context",
  food_label_role: "My Role",
  food_label_solution: "Implementation",
  food_label_outcome: "Measured Impact",
  food_status: "Workflow projects · Internal operations",
  menu_title: "Menu Operations Automation",
  menu_tag: "BUSINESS PRACTICE · EXCEL AUTOMATION · JUN–AUG 2026",
  menu_desc: "Enter confirmed menus and meal counts. Generate purchasing quantities, costs, and operational documents.",
  menu_stat_1_label: "Linked worksheets",
  menu_stat_2_label: "Excel formula cells",
  menu_stat_3_label: "Unique dish names",
  menu_stat_4_value: "~10 min",
  menu_stat_4_label: "Human review per client",
  /* ── Creative Exploration ── */
  creative_index: "SELECT A DISCIPLINE",
  creative_non_ai_label: "Non-AI work",
  back_home: "← Back to home",
  back_categories: "← Back to categories",
  category_marketing: "Marketing",
  category_marketing_sub: "Campaigns · Content · Community",
  category_music: "Music",
  category_music_sub: "Original music · Piano arrangements",

  song_genre: "Folk / Indie · Original English Song",
  music_nature_label: "Personal Work",
  song_player_title: "A River Carries You to that Sea",
  music_play_label: "Play",
  music_pause_label: "Pause",
  music_seek_label: "Seek within track:",
  song_desc_1: "An original English song, co-created with a friend.",
  song_desc_2:
    "A song about drifting, belonging, and becoming yourself, told through images of blind turtles, potters, and tears crystallized into salt.",
  newspaper_song_title: "The Newspaper Song | Jazz Piano Arrangement",
  newspaper_song_genre: "Jazz · Piano Arrangement",
  newspaper_song_cover_alt: "Decorative illustrated piano-key cover for The Newspaper Song jazz arrangement.",
  newspaper_song_desc_1:
    "As a child, I often sang The Newspaper Song with my grandparents. My grandmother cared for me as I grew up, and this cheerful childhood tune became part of those everyday memories.",
  newspaper_song_desc_2:
    "In this arrangement, I revisit the familiar melody as a gentle, flowing jazz piano piece, giving its original brightness a quiet touch of melancholy. It is my way of returning to the moments we spent singing together.",
  newspaper_song_credit: "Arrangement · Piano · Production: Scarlet Zhan",

  lyrics_header: "FULL LYRICS",
  lyrics_expand: "Expand Lyrics",
  lyrics_collapse: "Collapse",

  /* ── Footer ── */
  footer_watermark: "COLLAB",
  footer_cta: "Let's make something together.",
  footer_email_btn: "Email",
  copy_email: "Copy email",
  footer_copied: "Copied!",
  footer_rights: "All rights reserved",
};

const zh: typeof en = {
  toggle: "English",

  back: "← 返回主页",

  nav_home_label: "首页",
  nav_about_sublabel: "我的故事",
  nav_about_label: "我的故事",
  nav_about_desc: "从音乐、营销到 AI",

  nav_brand_sublabel: "AI 与自动化",
  nav_brand_label: "AI 与自动化",
  nav_brand_desc: "业务流程 · 实施落地 · 运营",

  nav_ai_sublabel: "项目集",
  nav_ai_label: "我的作品",
  nav_ai_desc: "课程项目 · Vibe Coding",

  nav_creative_sublabel: "精选作品",
  nav_creative_label: "营销与音乐",
  nav_creative_desc: "营销 · 音乐",
  inner_nav_aria: "页面导航",

  home_bio: "我把业务中的重复工作转化为实用的工具和流程。从音乐与营销出发，我正在探索如何用 AI 改善日常工作。",
  home_positioning: "AI 落地与工作流自动化",

  about_overview_heading: "从音乐与营销，到 AI 落地。",
  about_intro: "我的背景始于音乐商业与营销。在纽约大学学习期间，我关注如何理解受众、把创意传递给人。 2026 年夏天，我在供应链实习中参与了 AI 检测报告自动化，并独立搭建菜单运营工具。看到这些工具真正减少了团队的重复劳动，我开始把职业方向转向 AI 的实际应用。 如今，在康奈尔大学攻读管理学硕士的同时，我继续探索如何把 AI 融入业务流程，让日常工作更高效。我也通过 AI 辅助编程制作小产品，在动手尝试中理解这些工具能做什么、又有哪些局限。 从供应链到营销，我希望把对业务的理解转化为具体的改进，让 AI 在实际工作中发挥价值。",
  about_avatar_alt: "Scarlet 的卡通形象，双手自然交叠。",
  about_education_label: "教育背景",
  about_cornell_expected: "预计2027年5月毕业",
  about_story_title: "个人故事",
  about_story_subtitle: "如果你想进一步了解这次转变背后的故事。",
  about_story_p1:
    "2025 年夏天，奶奶因车祸意外离世。此后的大半年里，我一直很难从失去她的痛苦中走出来。",
  about_story_p2:
    "那时我在纽约学习 Music Business，生活里有音乐、艺术，也有大量关于哲学的阅读与思考。我反复想着重生与轮回、生命的意义，还有伊壁鸠鲁关于死亡的观点：如果身体与灵魂最终都会消散，那么一个人的存在，究竟意味着什么？",
  about_story_p4:
    "2026 年夏天的供应链实习，让这种愿望第一次在工作中变得具体。我和工程师一起推进检测报告自动化，也独立搭建了菜单运营工具。对我来说，最有意义的是看到自己参与做出的东西，真的能替别人省下一些时间和力气。",
  about_story_p5:
    "这也是 AI 开始真正吸引我的原因。曾经，我觉得自己面对很多事情都无能为力。而这些实践让我看见，有了新的工具，我可以把一个想法做出来，解决一个具体的问题，再尝试下一个。AI 让这种可能性变得更大，也让我对自己能够做什么，有了新的期待。",
  about_story_p6:
    "现在，我继续探索工作流自动化，也用 AI 辅助编程搭建网站、小游戏和产品原型。",
  about_story_p7:
    "我想继续探索，继续动手，把曾经的无力感，慢慢变成改变生活的能力。哪怕只是解决一个小问题，让一个人的日常轻松一点，也是值得的。",
  about_story_p8:
    "让我们从自己能做的事情开始，为自己，也为身边的人。",
  about_story_opening_p3:
    "很多个夜晚，我躺在床上，一遍遍追问这些没有答案的问题，直到凌晨四点仍然无法入睡。我原本希望从音乐、艺术和哲学中找到安慰，却发现自己越是反复追问，就越痛苦。",
  about_story_opening_p4:
    "渐渐地，我开始把注意力从那些无法回答的问题，转向自己能亲手做的事情。修好一根水管，换好一个灯泡，让家里某个坏掉的东西重新运转。这些小事无法消除悲伤，却实实在在地改善了我的生活。我开始感受到，改变可以从自己的双手开始，哪怕只是很小的一步。",

  about_cornell: "康奈尔大学",
  about_cornell_degree: "管理学硕士（MPS）",
  about_cornell_years: "2026年8月–2027年5月",
  about_nyu: "纽约大学",
  about_nyu_degree: "音乐商业学士（B.M.）",
  about_nyu_minor: "GPA 3.8",
  about_nyu_years: "2023年1月–2026年5月",

  work_title_1: "营销",
  work_title_2: "与创意",
  work_desc: "精选营销案例、受众沟通、音乐与创意作品。",
  creative_landing_title_1: "营销与",
  creative_landing_title_2: "音乐",
  creative_landing_subtitle: "营销 · 音乐",
  label_what_i_did: "我的工作",
  label_what_i_learned: "我的收获",
  label_impact: "成果",
  label_media_coverage: "媒体报道",
  label_campaign_assets: "营销素材",
  label_marketing_intern: "市场营销实习生",
  label_professional_experience: "工作实践",
  label_problem: "背景问题",
  label_solution: "实施方式",
  label_outcome: "成果",
  label_reflection: "复盘",
  label_my_perspective: "我的思考",

  kent_city: "上海",
  kent_company: "Kent文化传媒",
  kent_title: "第二届全球云知音\n国际钢琴展演",
  kent_subtitle: "品牌重塑 · 营销协调 · 执行落地",
  kent_did_1:
    "参与第二届全球云知音国际钢琴展演的品牌升级与营销传播，工作覆盖视觉物料、线上内容和现场落地。",
  kent_did_2:
    "设计海报、舞台背景、工作证和宣传物料，与制作及现场团队协调，并支持小红书、微信和抖音内容。",
  kent_learned_1:
    "我学会不只关注曝光，还要考虑观众能否辨认这个活动，并理解它的特点。",
  kent_learned_2:
    "要让视觉、舞台物料和线上信息保持一致，需要与负责各部分的人清楚沟通。",
  kent_stat_1: "家主流媒体报道",
  kent_stat_2: "社交媒体粉丝增长",
  kent_stat_3: "观众互动率提升",
  kent_stat_4: "知名合作伙伴",
  kent_gallery_1: "主视觉海报",
  kent_gallery_2: "评委卡片",
  kent_gallery_3: "工作证",
  kent_gallery_4: "照片直播海报",
  kent_gallery_5: "佳妮奖",
  kent_gallery_6: "竖幅展板",
  kent_gallery_7: "现场背景板",
  kent_gallery_8: "大屏展示",

  theatr_city: "纽约",
  theatr_subtitle: "内容策略 · 社群运营 · KOL合作",
  theatr_did_1:
    "在百老汇票务与内容平台 Theatr 实习期间，我参与中文内容、小红书与 Instagram 社群运营以及 KOL 合作。",
  theatr_did_2:
    "制作百老汇相关内容，用 Excel 跟踪覆盖与互动，管理500余次用户互动，并参与 KOL 原创音乐视频制作。",
  theatr_learned_1:
    "有机社群增长的工作，让我开始关注交流的质量，而不只是粉丝数量。",
  theatr_learned_2:
    "当我们能为真正关心戏剧的人制作有用的内容时，对受众的理解才体现出价值。",
  theatr_learned_3:
    "活跃社群成员也会影响信息在平台内部被分享的方式。",
  theatr_stat_1: "小红书点赞与收藏",
  theatr_stat_2: "Instagram社群规模",
  theatr_stat_3: "KOL视频播放量",
  theatr_stat_4: "社群新增人数",
  theatr_platforms: "平台链接",
  theatr_video_label: "KOL原创音乐视频",

  jambox_city: "纽约",
  jambox_subtitle: "邮件营销 · 社交媒体运营 · 品牌推广",
  jambox_did_1:
    "在 Jambox Entertainment Studio，我参与录音室推广、使用 AWeber 和 Brevo 制作邮件营销活动，并为 Instagram、TikTok 和 YouTube 制作内容。",
  jambox_did_2:
    "我也参与了制作人 Tony Moran 和歌手 Deborah Cox 相关录音项目的现场支持和宣传内容工作。",
  jambox_learned_1:
    "录音室营销让我理解，音乐人在选择合作地点和伙伴时，信任非常重要。",
  jambox_learned_2:
    "邮件活动让我练习如何维持有用、持续的沟通，而不只依赖单次推广。",
  jambox_stat_1: "邮件打开率",
  jambox_stat_2: "邮件订阅用户",
  jambox_stat_3: "Instagram粉丝",
  jambox_stat_4: "TikTok单条最高播放",
  jambox_platforms: "平台链接",
  jambox_link_website: "官方网站",
  jambox_gallery_1: "AWeber Campaign 数据",
  jambox_gallery_2: "订阅用户列表",
  jambox_gallery_3: "邮件内容",
  jambox_gallery_4: "Instagram 主页",

  lightbox_close: "关闭 ✕",

  ai_title_1: "AI 与",
  ai_title_2: "自动化",
  builds_heading: "我的作品",
  builds_count_academic: "个课程项目",
  builds_count_vibe: "个 AI 辅助编程作品",
  builds_academic_heading: "01 / 研究与分析",
  builds_academic_subtitle: "课程项目",
  ss_academic_label: "课程项目",
  builds_vibe_heading: "02 / Vibe Coding / AI 辅助编程作品",
  builds_vibe_subtitle: "用 AI 辅助编程制作的产品原型与小游戏。",
  builds_open_project: "查看项目",
  netflix_academic_label: "独立完成的课程项目",
  netflix_tableau_label: "Tableau 数据可视化",
  netflix_project_title: "Netflix 内容目录分析",
  netflix_card_summary: "我独立完成的 Tableau 数据可视化项目，分析 Netflix 历史内容目录快照。",
  netflix_open_case: "查看项目",
  netflix_close_case: "关闭 Netflix 内容目录分析",
  netflix_question_label: "研究问题",
  netflix_question: "从内容形式、加入年份、制作国家、类型和评级中，可以看到哪些特征？",
  netflix_project_date: "独立完成的课程项目 · Systems & Analytics Tableau 期末项目 · 2026年10月18日",
  netflix_my_work_label: "我的工作",
  netflix_my_work: "我独立整理了内容、国家和类型三张独立的数据表，拆分多值字段，并使用 COUNTD([show_id]) 避免内容条目被重复计数。我完成了 Tableau 可视化和书面分析。",
  netflix_findings_label: "五个分析视图",
  netflix_total_label: "条内容",
  netflix_movies: "电影",
  netflix_shows: "剧集",
  netflix_title_count: "条内容",
  netflix_added_title_count: "条新增内容",
  netflix_format_title: "内容形式构成",
  netflix_format_question: "电影和剧集各有多少条？",
  netflix_format_subtitle: "按不同内容条目统计 · 快照共8,807条",
  netflix_format_takeaway: "电影6,131条（69.6%），剧集2,676条（30.4%）。",
  netflix_format_chart_aria: "圆环图：6,131部电影，占69.6%；2,676部剧集，占30.4%。",
  netflix_year_title: "按年份统计新增内容",
  netflix_year_question: "图中各年份新增了多少条内容？",
  netflix_year_subtitle: "按加入年份统计的内容数量 · 2021年数据截至9月25日",
  netflix_year_takeaway: "2019和2020年的新增条目最多；2021年仅截至9月25日，且这些新增条目数量不等于目录净增长。",
  netflix_year_chart_aria: "折线图展示2008年至2021年的新增内容条目数。2021年数据截至9月25日。",
  netflix_year_values_aria: "2008年至2021年每年的新增内容数量。",
  netflix_country_title: "制作国家前十",
  netflix_country_question: "哪些国家最常出现在制作国家记录中？",
  netflix_country_subtitle: "制作国家记录数",
  netflix_country_chart_aria: "制作国家记录数前十。一个内容条目可能列出多个国家，因此记录数会重叠。",
  netflix_country_takeaway: "美国（3,690条）、印度（1,046条）和英国（806条）记录最多；这些数量可能重叠。",
  netflix_country_credits: "制作国家记录",
  netflix_us: "美国",
  netflix_india: "印度",
  netflix_uk: "英国",
  netflix_canada: "加拿大",
  netflix_france: "法国",
  netflix_japan: "日本",
  netflix_spain: "西班牙",
  netflix_south_korea: "韩国",
  netflix_germany: "德国",
  netflix_mexico: "墨西哥",
  netflix_category_title: "内容类型前十",
  netflix_category_question: "哪些类型在目录中出现得最多？",
  netflix_category_subtitle: "类型记录数",
  netflix_category_assignments: "类型记录",
  netflix_category_chart_aria: "类型记录数前十。一个内容条目可对应多个类型，因此数量会重叠。",
  netflix_category_takeaway: "国际电影（2,752条）、剧情类（2,427条）和喜剧类（1,674条）记录最多；类型记录会重叠。",
  netflix_cat_international_movies: "国际电影",
  netflix_cat_dramas: "剧情类",
  netflix_cat_comedies: "喜剧类",
  netflix_cat_international_tv: "国际剧集",
  netflix_cat_documentaries: "纪录片",
  netflix_cat_action_adventure: "动作与冒险",
  netflix_cat_tv_dramas: "电视剧",
  netflix_cat_independent_movies: "独立电影",
  netflix_cat_children_family: "儿童与家庭电影",
  netflix_cat_romantic_movies: "爱情电影",
  netflix_rating_title: "内容评级",
  netflix_rating_question: "各评级下分别有多少条内容？",
  netflix_rating_subtitle: "按评级统计内容条目 · 保留原始评级代码",
  netflix_rating_chart_aria: "按内容评级统计的条形图。",
  netflix_rating_takeaway: "TV-MA和TV-14是最常见的评级；另有7条内容的评级为Unknown。",
  netflix_unknown_rating: "未知",
  netflix_chart_caption: "依据我的原始 Tableau 工作簿数据重绘的网页图表。",
  netflix_source_note: "数据来源：Shivam Bansal 发布于 Kaggle 的公开 Netflix Movies and TV Shows 数据集，历史快照截至2021年9月25日，并非 Netflix 当前内容目录。",
  netflix_interpretation_label: "业务解读",
  netflix_interpretation: "这份目录以电影为主，制作国家记录主要来自美国、印度和英国。这些反映的是内容供给构成，并不代表观众实际观看情况。",
  netflix_limitations: "这是描述性目录分析，不含观看时长、订阅人数或单条内容成本数据。按年份新增的条目数不代表目录净增长，也无法据此判断受欢迎程度或投资回报。",
  netflix_next_questions_label: "下一步问题",
  netflix_next_questions: "先获取观看时长和单条内容成本数据，再比较多个时期的内容目录快照，然后再提出内容投资建议。",
  netflix_method_label: "我如何用 Tableau 完成分析",
  netflix_method_intro: "我独立完成了这项分析，并使用三张彼此独立的数据表。将内容、国家和类型记录分开，避免多值国家和类型条目相互组合后造成计数膨胀。",
  netflix_sources_label: "独立数据表",
  netflix_source_titles: "内容记录",
  netflix_source_countries: "制作国家记录",
  netflix_source_genres: "类型记录",
  netflix_source_rows: "条源数据行",
  netflix_method_separation: "这些行数分别属于不同数据表，不能相加作为不同内容条目数。国家与类型记录可能重叠。",
  netflix_formula_count_label: "按内容 ID 去重计数",
  netflix_formula_count_purpose: "即使一个内容条目对应多个国家或类型，也只计数一次。",
  netflix_formula_year_label: "提取加入年份",
  netflix_formula_year_purpose: "将 date_added 日期归入日历年份，用于按加入年份统计。",
  netflix_method_filters: "我通过筛选排除年份视图中缺少加入日期的条目，并选择制作国家与类型排名中显示的项目。",
  netflix_method_details: "数据清理与其他发现",
  netflix_data_preparation_label: "数据整理",
  netflix_data_preparation: "我清理了空格并统一日期格式，将误填在评级字段中的3个时长值更正，并保留7条 Unknown 评级记录。",
  netflix_missing_data: "国家表中有831条缺少国家信息的记录，仅在制作国家排名中排除。年份视图排除了10条缺少加入日期的内容。",
  netflix_workbook_label: "工作簿结构",
  netflix_workbook_detail: "我制作了5个工作表，并编排为8个叙事看板和一个 Tableau Story。视图涵盖内容形式、加入年份、制作国家、类型和评级。",
  netflix_more_findings_label: "其他发现",
  netflix_genre_finding: "主要类型：国际电影2,752条、剧情类2,427条、喜剧类1,674条。类型记录会重叠。",
  netflix_rating_finding: "TV-MA（3,207条）与 TV-14（2,160条）合计占内容目录的60.9%。",
  netflix_year_finding: "加入目录的内容：2019年2,016条，2020年1,879条，2021年1,498条，截至2021年9月25日。",

  ss_year_tag: "2026 · 纽约 · 课程项目",
  ss_desc: "以百老汇《Hamilton》改编项目为案例，探索受众分群、定价、需求情景与市场进入策略的市场研究项目。",
  ss_problem: "本项目尝试探索如何通过研究，让现场演出的早期市场决策更具体，尤其是受众兴趣、定价和传播渠道方面。",
  ss_solution:
    "我独立完成了 StageSignal Studio 市场策略与研究探索。以百老汇《Hamilton》改编项目为案例，完成受众分群、定价研究、需求情景分析和建议备忘录。",
  ss_outcome_1: "研究情景：预计收入 $23,862，入座率 97.9%",
  ss_outcome_2: "研究建议：普通票价 $75",
  ss_outcome_3: "研究模型 R² 0.863 / 0.870",
  ss_outcome_4: "研究模型售罄预测准确率 81.7%",
  ss_reflection: "这个项目让我练习把研究转化为清晰的建议。只有解释清楚数据对受众和实际市场决策意味着什么，分析才真正有用。",
  ss_cta: "查看项目",

  cm_desc: "一个团队共同制作的人才匹配原型，探索新兴音乐人与行业从业者如何建立联系。",
  cm_tag: "团队项目 · 使用 AI 辅助编程制作",
  cm_problem: "这个原型关注音乐行业中一个常见的连接难题：新兴音乐人与行业从业者常常依赖私人关系和分散的作品投稿建立联系。",
  cm_solution: "我与三位朋友共同设计 Commence，主要负责产品设计与内容方向。团队使用 AI 辅助编程制作并完善人才匹配原型。",
  cm_outcome: "团队完成了产品原型，并在纽约大学创业实验室展示。导师 Rob Weitzner 和行业从业者的反馈，帮助我们讨论问题、潜在用户和产品定位。",
  cm_reflection_1:
    "把行业观察转化为产品后，问题反而更多了：用户为什么愿意尝试，产品又如何获得他们的信任？",
  cm_reflection_2:
    "展示中的反馈，让我们更关注功能背后的需求，以及人们目前如何解决这个问题。",
  cm_reflection_3:
    "AI 辅助编程让原型更容易做出来，但理解问题仍然需要判断和交流。",
  cm_perspective:
    "我把原型看作一种让想法具体化、获得反馈并判断下一步改进方向的方式。",
  cm_cta: "查看原型",

  cq_tag: "个人作品 · 使用 AI 辅助编程制作",
  cq_title: "演唱会女王",
  cq_desc: "一款围绕音乐行业决策设计的互动游戏，让玩家在游戏过程中了解合同概念。",
  cq_problem: "音乐行业合同术语对新人来说不易理解，尤其是只通过法律或行业文字接触这些概念时。",
  cq_solution: "我使用 AI 辅助编程制作了一款互动叙事游戏。玩家以音乐经理人的身份做出选择，并在过程中接触音乐行业的合同概念。",
  cq_outcome_pre:
    "朋友和同学的非正式试用，帮助我调整游戏介绍概念的方式。这是一次小规模探索，并非正式的学习效果研究。",
  cq_outcome_bold: "重点是让陌生的决策更容易理解。",
  cq_reflection_1:
    "早期版本尝试了开放式剧情和多种结局。反馈表明，选择与合同概念之间的联系不总是清楚。",
  cq_reflection_2:
    "后来我改为关卡结构，让目标和反馈更清晰。",
  cq_reflection_3_pre:
    "AI 辅助编程让我更快尝试不同版本。更难的部分，是决定如何介绍信息，以及如何回应玩家的选择。",
  cq_reflection_3_bold: "清晰的结构比增加复杂度更重要。",
  cq_cta: "立即体验游戏",

  food_tag: "业务实践 · AI 产品运营 · 2026年6月至8月",
  food_title: "检测报告工作流自动化",
  food_desc: "串联供应商报告的收集、存储与分类、订单匹配、平台上传和人工复核。",
  food_btn: "查看案例",
  food_company: "SA | Food Supply Chain · AI 产品运营实习生 · 2026年6月至8月",
  food_stat_1_value: "17人工工时/天 → 约10分钟/天",
  food_stat_1_label: "每日合计人工工作 → 每日复核时间",
  food_stat_2_value: "约70份",
  food_stat_2_label: "每日报告 · 近100个供应商群",
  food_stat_3_value: "10% → 2%以下",
  food_stat_3_label: "月度订单匹配错误率",
  food_intro: "我在 SA | Food Supply Chain 实践了两个运营项目：与两位工程师协作的报告工作流，以及用于菜单运营的 Excel 工具。",
  food_project_1_title: "01 / 检测报告工作流自动化",
  food_project_1_context: "近100个供应商微信群让每日报告收集、订单匹配和平台上传成为繁琐的人工流程。",
  food_project_1_role_step_1: "梳理从报告收集到平台上传的工作流程。",
  food_project_1_role_step_2: "将运营需求转化为需求说明和订单匹配规则。",
  food_project_1_role_step_3: "与两位工程师共同测试、分析错误并迭代流程。",
  food_project_1_solution: "报告经过存储和分类后，与订单匹配，再准备上传至平台并由人工复核。",
  food_project_1_outcome: "每天处理约70份报告，覆盖近100个供应商群。每日人工工作从合计约17个人工工时，变为约10分钟的人工复核。月度匹配错误率从约10%降至2%以下。",
  food_workflow_title: "工作流示意图",
  food_workflow_note: "这是流程示意，并非实际系统截图。",
  food_workflow_step_1: "收集供应商群报告",
  food_workflow_step_2: "分类与存储",
  food_workflow_step_3: "匹配订单",
  food_workflow_step_4: "上传至追溯平台",
  food_workflow_step_5: "人工复核",
  food_technical_details: "技术细节",
  food_project_1_platform: "该工作流使用 Hermes 智能体平台开发。",
  food_project_1_effort: "每日工作包括约5小时的报告收集，以及两位员工各花约6小时将报告与订单匹配并上传。",
  food_project_2_title: "02 / 菜单运营自动化",
  food_project_2_context: "在整个客户组合中，三人营养师团队此前每周约需三个工作日完成菜单设计后的重复准备。新流程约为每个客户10分钟复核，两者范围不同。",
  food_project_2_role: "我独立梳理人工完成菜单设计后的流程，并制作 Excel 自动化工具。营养师仍负责设计菜单和录入每日 A/B 餐人数，工具负责计算和生成运营所需的数据。",
  food_project_2_solution: "经检查的工作簿包含10个工作表、5,789个公式单元格、1,131条每周报价，以及322条非空菜谱记录，对应316个不同菜品名称。这些数据描述工作簿规模，不是演示数据量。",
  food_project_2_outcome: "营养师录入菜单和每日 A/B 餐人数后，工具拆解食材、查询报价、估算采购量和成本，并准备运营分解表、系统上传数据和公示菜单。每个客户约需10分钟复核，但不能与此前整个客户组合的准备时间直接比较。表格引用需要维护，最终输出需要人工复核。",
  food_reflection: "这些项目让我学会先从真实工作流程和业务需求出发。对细节进行测试，与选择或制作工具同样重要。",
  food_label_context: "项目背景",
  food_label_role: "我的工作",
  food_label_solution: "落地方式",
  food_label_outcome: "实际成果",
  food_status: "工作流项目 · 内部运营",
  menu_title: "菜单运营自动化",
  menu_tag: "业务实践 · Excel 自动化 · 2026年6月至8月",
  menu_desc: "输入已确认的菜单和用餐人数，生成采购用量、成本和运营文档。",
  menu_stat_1_label: "联动工作表",
  menu_stat_2_label: "Excel 公式单元格",
  menu_stat_3_label: "不同菜品名称",
  menu_stat_4_value: "约10分钟",
  menu_stat_4_label: "每个客户的人工复核",
  creative_index: "选择作品类别",
  creative_non_ai_label: "非 AI 作品",
  back_home: "← 返回主页",
  back_categories: "← 返回分类",
  category_marketing: "营销",
  category_marketing_sub: "营销活动 · 内容 · 社群",
  category_music: "音乐",
  category_music_sub: "原创音乐 · 钢琴改编",

  song_genre: "Folk / Indie · 原创英文歌曲",
  music_nature_label: "个人作品",
  song_player_title: "A River Carries You to that Sea",
  music_play_label: "播放",
  music_pause_label: "暂停",
  music_seek_label: "歌曲播放进度：",
  song_desc_1: "原创英文歌曲，与朋友合作创作。",
  song_desc_2: "关于漂泊与归处，用盲龟、陶匠、泪水结成的盐，写人在命运里随波逐流，以及最终成为自己的那一刻。",
  newspaper_song_title: "《卖报歌》｜爵士钢琴改编",
  newspaper_song_genre: "爵士 · 钢琴改编",
  newspaper_song_cover_alt: "《卖报歌》爵士钢琴改编的钢琴键装饰插画。",
  newspaper_song_desc_1:
    "小时候，爷爷奶奶常和我一起唱《卖报歌》。奶奶一直照顾着我，这首轻快的童谣也陪伴着我长大。",
  newspaper_song_desc_2:
    "我将这段熟悉的旋律改编为一首舒缓、悠扬的爵士钢琴曲，让原本欢快的曲调带上一丝淡淡的悲伤。这是我用自己的方式，重新走近那些与爷爷奶奶一起唱歌的时光。",
  newspaper_song_credit: "改编 · 钢琴演奏 · 制作：Scarlet Zhan",

  lyrics_header: "完整歌词",
  lyrics_expand: "展开完整歌词",
  lyrics_collapse: "收起歌词",

  footer_watermark: "合作",
  footer_cta: "一起做点什么吧。",
  footer_email_btn: "发邮件",
  copy_email: "复制邮箱",
  footer_copied: "已复制！",
  footer_rights: "保留所有权利",
};

type Translations = typeof en;

interface LangContextValue {
  lang: Lang;
  t: (key: keyof Translations) => string;
  toggleLang: () => void;
}

const LangContext = createContext<LangContextValue>({
  lang: "en",
  t: (key) => en[key],
  toggleLang: () => {},
});

const STORAGE_KEY = "scarlet-lang";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "zh") return saved;
    } catch {}
    return "en";
  });

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch {}
  }, [lang]);

  const toggleLang = () => setLang(l => (l === "en" ? "zh" : "en"));
  const t = (key: keyof Translations): string => (lang === "en" ? en[key] : zh[key]);

  return (
    <LangContext.Provider value={{ lang, t, toggleLang }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}

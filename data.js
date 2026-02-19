const DATA = {
    jobs: [
        {
            id: 1,
            title: "Frontend Developer",
            company: "Google",
            location: "Mountain View, CA",
            type: "Full-time",
            salary: "$120k - $180k",
            tags: ["React", "TypeScript", "Next.js"],
            logoLetter: "G",
            color: "#4285F4"
        },
        {
            id: 2,
            title: "Backend Engineer",
            company: "Stripe",
            location: "Remote",
            type: "Full-time",
            salary: "$140k - $210k",
            tags: ["Ruby", "Go", "Distributed Systems"],
            logoLetter: "S",
            color: "#635BFF"
        },
        {
            id: 3,
            title: "Product Designer",
            company: "Airbnb",
            location: "San Francisco, CA",
            type: "Internship",
            salary: "$50/hr",
            tags: ["UI/UX", "Figma", "Design Systems"],
            logoLetter: "A",
            color: "#FF5A5F"
        },
        {
            id: 4,
            title: "Software Engineer L4",
            company: "Meta",
            location: "Menlo Park, CA",
            type: "Full-time",
            salary: "$150k - $230k",
            tags: ["C++", "Python", "React Native"],
            logoLetter: "M",
            color: "#0668E1"
        },
        {
            id: 5,
            title: "Data Scientist",
            company: "Amazon",
            location: "Seattle, WA",
            type: "Full-time",
            salary: "$130k - $200k",
            tags: ["ML", "Stats", "Python"],
            logoLetter: "A",
            color: "#FF9900"
        }
    ],
    prep: {
        aptitude: [
            { id: 1, title: "Quantitative Aptitude", topics: ["Profit & Loss", "Time & Work", "Percentages", "Ratio & Proportion"], problems: 120 },
            { id: 2, title: "Logical Reasoning", topics: ["Puzzles", "Syllogism", "Blood Relations", "Coding-Decoding"], problems: 85 },
            { id: 3, title: "Verbal Ability", topics: ["Grammar", "Reading Comprehension", "Synonyms & Antonyms"], problems: 60 }
        ],
        technical: [
            { id: 4, title: "Operating Systems", topics: ["Processes", "Threads", "Memory Management", "Deadlocks"], notes: "OS-Concepts.pdf" },
            { id: 5, title: "DBMS", topics: ["SQL", "Normalization", "Indexing", "Transactions"], notes: "DBMS-Handout.pdf" },
            { id: 6, title: "Computer Networks", topics: ["OSI Model", "TCP/IP", "HTTP/HTTPS", "DNS"], notes: "Networks-Guide.pdf" }
        ],
        hr: [
            { id: 7, title: "Tell me about yourself", guide: "How to structure your introduction for maximum impact." },
            { id: 8, title: "Why this company?", guide: "Tailoring your answer to show deep research and alignment." },
            { id: 9, title: "Handling Failure", guide: "Using the STAR method to describe challenging situations." }
        ]
    },
    companies: [
        {
            name: "Microsoft",
            hiring: "Off-campus & University",
            process: "3 Rounds (OA + 2 Technical + HR)",
            eligibility: "60% aggregate, No active backlogs",
            rounds: ["Online Assessment: 2 DSA Problems", "Round 1: DSA + Projects", "Round 2: System Design/CS Core", "HR Round: Behavioral"],
            color: "#737373"
        },
        {
            name: "Amazon",
            hiring: "Rolling Basis",
            process: "SDE Assessment + 3 Technical",
            eligibility: "B.Tech/M.Tech - Any branch",
            rounds: ["Online Assessment: Coding + Work Style", "Technical 1: DSA + Leadership Principles", "Technical 2: DSA Large Scale", "Bar Raiser: System Design"],
            color: "#FF9900"
        },
        {
            name: "Goldman Sachs",
            hiring: "Engineering Campus Outreach",
            process: "Aptitude + 2 Coding + HR",
            eligibility: "7.0+ CGPA",
            rounds: ["Online Test: Apti + Coding + CS Core", "Technical: High DSA focus", "Special Round: System Performance", "HR: Global exposure focus"],
            color: "#99badd"
        }
    ],
    dsa: [
        {
            topic: "Array",
            problems: [
                { id: "a1", name: "Two Sum", difficulty: "Easy", link: "https://leetcode.com/problems/two-sum/" },
                { id: "a2", name: "Maximum Subarray", difficulty: "Medium", link: "https://leetcode.com/problems/maximum-subarray/" },
                { id: "a3", name: "Remove Duplicates", difficulty: "Easy", link: "https://leetcode.com/problems/remove-duplicates-from-sorted-array/" },
                { id: "a4", name: "Trapping Rain Water", difficulty: "Hard", link: "https://leetcode.com/problems/trapping-rain-water/" }
            ]
        },
        {
            topic: "Linked List",
            problems: [
                { id: "l1", name: "Reverse Linked List", difficulty: "Easy", link: "https://leetcode.com/problems/reverse-linked-list/" },
                { id: "l2", name: "Detect Cycle", difficulty: "Medium", link: "https://leetcode.com/problems/linked-list-cycle/" },
                { id: "l3", name: "Merge Two Sorted Lists", difficulty: "Easy", link: "https://leetcode.com/problems/merge-two-sorted-lists/" }
            ]
        },
        {
            topic: "Dynamic Programming",
            problems: [
                { id: "d1", name: "Climbing Stairs", difficulty: "Easy", link: "https://leetcode.com/problems/climbing-stairs/" },
                { id: "d2", name: "Longest Increasing Subsequence", difficulty: "Medium", link: "https://leetcode.com/problems/longest-increasing-subsequence/" },
                { id: "d3", name: "Edit Distance", difficulty: "Hard", link: "https://leetcode.com/problems/edit-distance/" }
            ]
        }
    ]
};

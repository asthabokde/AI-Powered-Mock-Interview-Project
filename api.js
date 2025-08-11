// Simple API endpoints for OpenAI integration
// This is a mock implementation - in production, you would use a proper backend framework

// Mock OpenAI API responses for development
const mockAIResponses = {
    enhanceSummary: (text) => {
        return `${text} Passionate and results-driven professional with strong analytical and problem-solving skills. Committed to delivering high-quality work and driving organizational success through innovative solutions and collaborative teamwork.`;
    },
    
    enhanceBullets: (text) => {
        const sentences = text.split('.').filter(s => s.trim());
        return sentences.map(sentence => {
            const enhanced = sentence.trim();
            if (enhanced.toLowerCase().includes('developed') || enhanced.toLowerCase().includes('created')) {
                return `${enhanced}, resulting in 25% improvement in efficiency.`;
            } else if (enhanced.toLowerCase().includes('managed') || enhanced.toLowerCase().includes('led')) {
                return `${enhanced}, successfully delivering projects on time and within budget.`;
            } else if (enhanced.toLowerCase().includes('analyzed') || enhanced.toLowerCase().includes('researched')) {
                return `${enhanced}, providing actionable insights that drove strategic decisions.`;
            } else {
                return `${enhanced}, contributing to overall team success and project completion.`;
            }
        }).join('. ');
    },
    
    enhanceSentences: (text) => {
        return text
            .replace(/\./g, ' professionally.')
            .replace(/developed/g, 'strategically developed')
            .replace(/created/g, 'innovatively created')
            .replace(/managed/g, 'effectively managed')
            .replace(/led/g, 'successfully led')
            .replace(/analyzed/g, 'comprehensively analyzed')
            .replace(/researched/g, 'thoroughly researched');
    },
    
    suggestSkills: (jobTitle, summary) => {
        const skillMap = {
            'software engineer': ['JavaScript', 'Python', 'React', 'Node.js', 'Git', 'SQL', 'AWS', 'Docker', 'TypeScript', 'MongoDB'],
            'data scientist': ['Python', 'R', 'SQL', 'Machine Learning', 'TensorFlow', 'Pandas', 'NumPy', 'Tableau', 'Scikit-learn', 'Jupyter'],
            'product manager': ['Product Strategy', 'Agile', 'User Research', 'Data Analysis', 'JIRA', 'Figma', 'SQL', 'A/B Testing', 'Roadmapping', 'Stakeholder Management'],
            'designer': ['Figma', 'Adobe Creative Suite', 'Sketch', 'User Research', 'Prototyping', 'Design Systems', 'Illustration', 'Typography', 'User Experience', 'Wireframing'],
            'marketing': ['Digital Marketing', 'SEO', 'Google Analytics', 'Social Media', 'Content Creation', 'Email Marketing', 'PPC', 'Brand Management', 'Market Research', 'CRM'],
            'sales': ['Sales Strategy', 'CRM', 'Lead Generation', 'Negotiation', 'Client Relationship', 'Pipeline Management', 'Salesforce', 'Cold Calling', 'Account Management', 'Revenue Growth']
        };
        
        const text = (jobTitle + ' ' + summary).toLowerCase();
        
        for (const [role, skills] of Object.entries(skillMap)) {
            if (text.includes(role)) {
                return skills.slice(0, 8); // Return top 8 skills
            }
        }
        
        return ['Communication', 'Leadership', 'Problem Solving', 'Team Collaboration', 'Project Management', 'Time Management', 'Adaptability', 'Critical Thinking'];
    }
};

// API endpoints (mock implementation)
const apiEndpoints = {
    '/api/enhance-text': async (request) => {
        const { text, type } = await request.json();
        
        let enhancedText = text;
        switch (type) {
            case 'summary':
                enhancedText = mockAIResponses.enhanceSummary(text);
                break;
            case 'bullet points':
                enhancedText = mockAIResponses.enhanceBullets(text);
                break;
            case 'sentences':
                enhancedText = mockAIResponses.enhanceSentences(text);
                break;
            default:
                enhancedText = text;
        }
        
        return {
            status: 200,
            body: { enhancedText }
        };
    },
    
    '/api/suggest-skills': async (request) => {
        const { jobTitle, summary } = await request.json();
        const skills = mockAIResponses.suggestSkills(jobTitle, summary);
        
        return {
            status: 200,
            body: { skills }
        };
    }
};

// Mock server implementation
if (typeof window !== 'undefined') {
    // Client-side mock implementation
    window.mockAPI = {
        async fetch(url, options = {}) {
            const endpoint = apiEndpoints[url];
            if (!endpoint) {
                throw new Error(`Endpoint ${url} not found`);
            }
            
            // Simulate network delay
            await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));
            
            const result = await endpoint(options);
            
            return {
                ok: result.status === 200,
                status: result.status,
                json: async () => result.body
            };
        }
    };
    
    // Override fetch for development
    const originalFetch = window.fetch;
    window.fetch = async (url, options) => {
        if (url.startsWith('/api/')) {
            return window.mockAPI.fetch(url, options);
        }
        return originalFetch(url, options);
    };
}

// Export for Node.js environment
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        mockAIResponses,
        apiEndpoints
    };
} 
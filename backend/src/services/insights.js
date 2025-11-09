function generateInsightString(taskCounts) {
    const { totalOpen, priorityDistribution, dueSoonCount } = taskCounts;
    
    // Find the dominant priority
    let dominantPriority = 'Medium';
    // Logic to determine if High or Low tasks are > 50%
    
    let insight = `You have **${totalOpen}** open tasks.`;
    
    if (dueSoonCount > 0) {
        insight += ` **${dueSoonCount}** are due in the next 7 days.`;
    }
    
    if (totalOpen > 5 && dominantPriority) {
        insight += ` Most of your backlog is categorized as **${dominantPriority}** priority.`;
    }
    
    return insight; // This string is what the API sends to the frontend.
}

module.exports = { generateInsightString };
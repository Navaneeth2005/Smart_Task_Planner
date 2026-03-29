/**
 * Priority Service
 * Calculates task priority based on deadline proximity
 */

class PriorityService {
    /**
     * Calculate priority based on days until deadline
     * @param {string} deadline - Task deadline date
     * @returns {string} Priority level: High, Medium, or Low
     */
    static calculate(deadline) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        const deadlineDate = new Date(deadline);
        deadlineDate.setHours(0, 0, 0, 0);
        
        const diffTime = deadlineDate - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        // Priority rules:
        // High: <= 2 days or overdue
        // Medium: 3-7 days
        // Low: > 7 days
        
        if (diffDays <= 2) return 'High';
        if (diffDays <= 7) return 'Medium';
        return 'Low';
    }
    
    /**
     * Get priority color for UI
     * @param {string} priority 
     * @returns {string} CSS class name
     */
    static getColorClass(priority) {
        const colors = {
            'High': 'danger',
            'Medium': 'warning',
            'Low': 'success',
            'Overdue': 'secondary'
        };
        return colors[priority] || 'secondary';
    }
}

module.exports = PriorityService;

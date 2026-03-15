import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchHCPs, setFormData } from '../store/interactionSlice';
import { Calendar, Clock, User, FileText, Search, Mic, Plus, Smile, Meh, Frown, Lock } from 'lucide-react';

const InteractionForm = () => {
    const dispatch = useDispatch();
    const hcps = useSelector((state) => state.interactions.hcps);
    const formData = useSelector((state) => state.interactions.currentInteraction);

    useEffect(() => {
        dispatch(fetchHCPs());
    }, [dispatch]);

    // No handleChange - form is read-only
    const handleSubmit = (e) => {
        e.preventDefault();
        // Submit is disabled
    };

    return (
        <div className="glass-panel left-panel relative">
            <div className="flex justify-between items-center mb-4">
                <h2>Log HCP Interaction</h2>
                <div className="flex items-center gap-1 text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                    <Lock size={12} /> Read-Only (AI Controlled)
                </div>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="form-grid">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">HCP Name</label>
                        <div className="input-wrapper">
                            <input
                                type="text"
                                name="hcp_name"
                                value={formData.hcp_name}
                                readOnly
                                className="input-field bg-gray-50 cursor-not-allowed"
                                placeholder="AI will fill this..."
                            />
                            <Search className="input-icon" size={18} />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Interaction Type</label>
                        <div className="input-wrapper">
                            <input
                                type="text"
                                name="interaction_type"
                                value={formData.interaction_type}
                                readOnly
                                className="input-field bg-gray-50 cursor-not-allowed"
                            />
                        </div>
                    </div>
                </div>

                <div className="form-grid">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                        <div className="input-wrapper">
                            <input
                                type="text"
                                name="date"
                                value={formData.date}
                                readOnly
                                className="input-field bg-gray-50 cursor-not-allowed"
                            />
                            <Calendar className="input-icon" size={18} />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
                        <div className="input-wrapper">
                            <input
                                type="text"
                                name="time"
                                value={formData.time}
                                readOnly
                                className="input-field bg-gray-50 cursor-not-allowed"
                            />
                            <Clock className="input-icon" size={18} />
                        </div>
                    </div>
                </div>

                <div className="form-group">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Attendees</label>
                    <div className="input-wrapper">
                        <input
                            type="text"
                            name="attendees"
                            value={formData.attendees}
                            readOnly
                            className="input-field bg-gray-50 cursor-not-allowed"
                            placeholder="AI will fill this..."
                        />
                        <User className="input-icon" size={18} />
                    </div>
                </div>

                <div className="form-group">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Topics Discussed</label>
                    <div className="input-wrapper">
                        <textarea
                            name="notes"
                            value={formData.notes}
                            readOnly
                            className="input-field bg-gray-50 cursor-not-allowed"
                            placeholder="AI will fill this..."
                        />
                        <FileText className="input-icon" size={18} />
                    </div>
                    <button type="button" className="link-button opacity-50 cursor-not-allowed">
                        <Mic size={16} />
                        Summarize from Voice Note (Requires Consent)
                    </button>
                </div>

                <div className="section-title">Materials Shared / Samples Distributed</div>

                <div className="form-group">
                    <div className="flex-between mb-2">
                        <label className="subsection-title">Materials Shared</label>
                    </div>
                    <div className="flex-between">
                        <div className="empty-state">{formData.materials || 'No materials shared.'}</div>
                        <button type="button" className="btn-secondary opacity-50 cursor-not-allowed">
                            <Search size={16} /> Search/Add
                        </button>
                    </div>
                </div>

                <div className="form-group">
                    <div className="flex-between mb-2">
                        <label className="subsection-title">Samples Distributed</label>
                    </div>
                    <div className="flex-between">
                        <div className="empty-state">{formData.samples || 'No samples added.'}</div>
                        <button type="button" className="btn-secondary opacity-50 cursor-not-allowed">
                            <Plus size={16} /> Add Sample
                        </button>
                    </div>
                </div>

                <div className="form-group">
                    <label className="subsection-title block mb-2">Observed/Inferred HCP Sentiment</label>
                    <div className="radio-group opacity-75">
                        <label className="radio-label cursor-not-allowed">
                            <input
                                type="radio"
                                name="sentiment"
                                value="Positive"
                                checked={formData.sentiment === 'Positive'}
                                readOnly
                                className="radio-input"
                            />
                            <span className="flex items-center gap-1 text-green-600"><Smile size={18} /> Positive</span>
                        </label>
                        <label className="radio-label cursor-not-allowed">
                            <input
                                type="radio"
                                name="sentiment"
                                value="Neutral"
                                checked={formData.sentiment === 'Neutral'}
                                readOnly
                                className="radio-input"
                            />
                            <span className="flex items-center gap-1 text-yellow-600"><Meh size={18} /> Neutral</span>
                        </label>
                        <label className="radio-label cursor-not-allowed">
                            <input
                                type="radio"
                                name="sentiment"
                                value="Negative"
                                checked={formData.sentiment === 'Negative'}
                                readOnly
                                className="radio-input"
                            />
                            <span className="flex items-center gap-1 text-red-600"><Frown size={18} /> Negative</span>
                        </label>
                    </div>
                </div>

                <div className="form-group">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Outcomes</label>
                    <div className="input-wrapper">
                        <textarea
                            name="outcomes"
                            value={formData.outcomes}
                            readOnly
                            className="input-field bg-gray-50 cursor-not-allowed"
                            placeholder="AI will fill this..."
                        />
                        <FileText className="input-icon" size={18} />
                    </div>
                </div>

                <div className="form-group">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Follow-up Actions</label>
                    <div className="input-wrapper">
                        <input
                            type="text"
                            name="follow_up"
                            value={formData.follow_up}
                            readOnly
                            className="input-field bg-gray-50 cursor-not-allowed"
                            placeholder="AI will fill this..."
                        />
                        <Calendar className="input-icon" size={18} />
                    </div>
                </div>

                <div className="form-group">
                    <button type="submit" className="btn-primary opacity-50 cursor-not-allowed" disabled>
                        Log Interaction (Use Chat)
                    </button>
                </div>
            </form>
        </div >
    );
};

export default InteractionForm;

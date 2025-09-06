
import React, { useState, useEffect } from 'react';
import type { CommunicationData } from './types';
import { fetchCommunicationData } from './services/geminiService';
import Dashboard from './components/Dashboard';
import LoadingSpinner from './components/LoadingSpinner';
import Icon from './components/Icon';

const App: React.FC = () => {
  const [data, setData] = useState<CommunicationData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const communicationData = await fetchCommunicationData();
        setData(communicationData);
      } catch (err) {
        if (err instanceof Error) {
            setError(`Failed to fetch AI-generated data. Please ensure your Gemini API key is configured correctly. Error: ${err.message}`);
        } else {
            setError("An unknown error occurred.");
        }
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    // eslint-disable-next-line react-hooks/exhaustive-deps
    loadData();
  }, []);

  const handleSendEmail = (emailId: string) => {
    setData(prevData => {
      if (!prevData) return null;

      const updatedEmails = prevData.emails.map(email =>
        email.id === emailId ? { ...email, status: 'Resolved' as 'Resolved' } : email
      );

      const resolvedCount = updatedEmails.filter(e => e.status === 'Resolved').length;
      const pendingCount = updatedEmails.length - resolvedCount;

      return {
        ...prevData,
        emails: updatedEmails,
        analytics: {
          ...prevData.analytics,
          resolvedCount,
          pendingCount,
        }
      };
    });
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center h-screen">
          <LoadingSpinner />
          <p className="mt-4 text-lg text-brand-secondary">Generating realistic communication data with AI...</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="flex flex-col items-center justify-center h-screen text-center p-8">
            <Icon name="error" className="w-16 h-16 text-red-500 mb-4" />
          <h2 className="text-2xl font-bold text-red-400 mb-2">An Error Occurred</h2>
          <p className="text-brand-secondary max-w-2xl">{error}</p>
        </div>
      );
    }

    if (data) {
      return <Dashboard data={data} onSendEmail={handleSendEmail} />;
    }

    return null;
  };

  return <div className="min-h-screen font-sans">{renderContent()}</div>;
};

export default App;

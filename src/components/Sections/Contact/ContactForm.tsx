  const handleSendMessage = useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      setStatus('submitting');

      try {
        const formData = new FormData();
        formData.append('53bffde3-dff2-44b6-9bf4-72f0ca6feada');
        formData.append('subject', `New Portfolio Message from ${data.name}`);
        formData.append('name', data.name);
        formData.append('email', data.email);
        formData.append('message', data.message);

        const response = await fetch('https://web3forms.com', {
          method: 'POST',
          body: formData,
        });

        const result = await response.json();
        if (result.success) {
          setStatus('success');
          setData(defaultData);
        } else {
          console.error('Web3Forms error:', result);
          setStatus('error');
        }
      } catch (err) {
        console.error('Fetch error:', err);
        setStatus('error');
      }
    },
    [data, defaultData],
  );


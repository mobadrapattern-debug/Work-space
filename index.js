    const form = document.getElementById('orderForm');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const items = [];
      for (const input of form.elements) {
        if (input.type === 'number' && input.value > 0) {
          items.push(`${input.name} x${input.value}`);
        }
      }

      

      const table = new URLSearchParams(window.location.search).get('table') || '1';
      await fetch('/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ table, items })
      });

      alert('Order sent!');
    });


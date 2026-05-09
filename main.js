document.addEventListener('DOMContentLoaded', () => {

    // Dismiss flash messages after 5 seconds
    const flashMessages = document.querySelectorAll('.alert');
    if (flashMessages.length > 0) {
        setTimeout(() => {
            flashMessages.forEach(msg => {
                msg.style.opacity = '0';
                setTimeout(() => msg.remove(), 500);
            });
        }, 5000);
    }

    const postForm = document.getElementById('create-post-form');
    if (postForm) {
        postForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const content = document.getElementById('post-content').value;
            const submitBtn = postForm.querySelector('button[type="submit"]');
            
            if(!content.trim()) return;

            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processing...';

            try {
                const response = await fetch('/api/post', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ content })
                });

                const data = await response.json();

                if (response.ok) {
                    window.location.reload();
                } else if (response.status === 400 && data.status === 'cyberbullying_detected') {
                    // Show SweetAlert warning
                    Swal.fire({
                        icon: 'error',
                        title: 'Content Blocked',
                        html: `
                            <p style="margin-bottom:15px;font-size:16px;">
                                ${data.message}
                            </p>
                            <div style="background:#fef2f2; border:1px solid #fecaca; padding:15px; border-radius:8px; text-align:left;">
                                <strong>Evaluation Details:</strong><br/>
                                <span style="color:#b91c1c;">Label Found: ${data.label}</span><br/>
                                <span style="color:#b91c1c;">Confidence: ${(data.probability * 100).toFixed(1)}%</span><br/>
                                <span style="color:#b91c1c;">Account Restricted Until: ${data.restricted_until}</span>
                            </div>
                        `,
                        confirmButtonText: 'I understand',
                        confirmButtonColor: '#1da1f2'
                    });
                } else if (response.status === 403 && data.status === 'blocked') {
                    Swal.fire({
                        icon: 'warning',
                        title: 'Account Restricted',
                        text: `${data.message} Restriction lifts at ${data.restricted_until}.`,
                        confirmButtonColor: '#1da1f2'
                    });
                } else {
                    Swal.fire('Error', data.message || 'An error occurred', 'error');
                }
            } catch (err) {
                console.error(err);
                Swal.fire('Error', 'Network error occurred', 'error');
            } finally {
                submitBtn.disabled = false;
                submitBtn.innerHTML = 'Post';
            }
        });
    }

    const commentForm = document.getElementById('create-comment-form');
    if (commentForm) {
        commentForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const content = document.getElementById('comment-content').value;
            const postId = document.getElementById('post-id').value;
            const submitBtn = commentForm.querySelector('button[type="submit"]');
            
            if(!content.trim()) return;

            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processing...';

            try {
                const response = await fetch('/api/comment', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ content, post_id: postId })
                });

                const data = await response.json();

                if (response.ok) {
                    window.location.reload();
                } else if (response.status === 400 && data.status === 'cyberbullying_detected') {
                    // Show SweetAlert warning
                    Swal.fire({
                        icon: 'error',
                        title: 'Content Blocked',
                        html: `
                            <p style="margin-bottom:15px;font-size:16px;">
                                ${data.message}
                            </p>
                            <div style="background:#fef2f2; border:1px solid #fecaca; padding:15px; border-radius:8px; text-align:left;">
                                <strong>Evaluation Details:</strong><br/>
                                <span style="color:#b91c1c;">Label Found: ${data.label}</span><br/>
                                <span style="color:#b91c1c;">Confidence: ${(data.probability * 100).toFixed(1)}%</span><br/>
                                <span style="color:#b91c1c;">Account Restricted Until: ${data.restricted_until}</span>
                            </div>
                        `,
                        confirmButtonText: 'I understand',
                        confirmButtonColor: '#1da1f2'
                    });
                } else if (response.status === 403 && data.status === 'blocked') {
                    Swal.fire({
                        icon: 'warning',
                        title: 'Account Restricted',
                        text: `${data.message} Restriction lifts at ${data.restricted_until}.`,
                        confirmButtonColor: '#1da1f2'
                    });
                } else {
                    Swal.fire('Error', data.message || 'An error occurred', 'error');
                }
            } catch (err) {
                console.error(err);
                Swal.fire('Error', 'Network error occurred', 'error');
            } finally {
                submitBtn.disabled = false;
                submitBtn.innerHTML = 'Reply';
            }
        });
    }
});

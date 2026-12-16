                        },
                        text: () => Promise.resolve('{}')
                    });
                }
            }
            return originalFetch(...args);
        };

        initInterceptors();

        // UI Mobile Compacta
        var F = document.createElement('div');
        F.style.position = 'fixed';
        F.style.top = '10px';
        F.style.right = '10px';
        F.style.zIndex = '999999';
        F.style.background = '#000';
        F.style.color = '#fff';
        F.style.padding = '5px 10px';
        F.style.borderRadius = '5px';
        F.style.fontSize = '12px';
        F.innerHTML = 'SabioX7 Mobile Active';
        document.body.appendChild(F);

})();

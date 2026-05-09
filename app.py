from app import create_app

# The ML Model takes time to initialize when imported, so on first boot
# the service will log 'Model loaded successfully.' naturally.

app = create_app()

if __name__ == '__main__':
    app.run(debug=True, port=5000)

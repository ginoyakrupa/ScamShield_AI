# ScamShield AI
Checks a website URL and shows safe %, danger %, advice, the original site (for known brands) and a full report.

## Run on Windows
1. Install Python from python.org (tick **Add Python to PATH**).
2. Extract the zip and open the folder that contains `app.py` in VS Code.
3. In the terminal run `python -m pip install -r requirements.txt`, then `python app.py`.
4. Open http://127.0.0.1:5000
5. Chrome > `chrome://extensions` > Developer mode > Load unpacked > select `extension`, then pin it.

`START.bat` does steps 3 and 4 with a double click.

## Online (Render)
Upload all files to a public GitHub repo. Create a Web Service with build command
`pip install -r requirements.txt`, start command `gunicorn app:app`, instance type Free.
The extension still uses the local server.

## Project report
Put screenshots in `screenshots/` and run `python make_report.py`.

## Limitations
`dataset.csv` is synthetic demo data, so the reported accuracy is not real-world accuracy.
Only the URL is analysed and the official brand list is short. No result is a guarantee.

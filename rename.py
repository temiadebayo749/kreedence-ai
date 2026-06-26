import os

def replace_in_file(filepath):
    try:
        with open(filepath, 'r') as f:
            content = f.read()
    except UnicodeDecodeError:
        return
        
    new_content = content.replace('Kreedence', 'Kreedence').replace('kreedence', 'kreedence').replace('KREEDENCE', 'KREEDENCE')
    
    if new_content != content:
        with open(filepath, 'w') as f:
            f.write(new_content)
        print(f"Updated {filepath}")

for root, dirs, files in os.walk('.'):
    if 'node_modules' in root or '.git' in root or 'venv' in root or '__pycache__' in root or 'target' in root or '.next' in root:
        continue
    for file in files:
        if not file.endswith('.pyc'):
            replace_in_file(os.path.join(root, file))

if os.path.exists('programs/kreedence'):
    os.rename('programs/kreedence', 'programs/kreedence')
    print("Renamed programs/kreedence to programs/kreedence")


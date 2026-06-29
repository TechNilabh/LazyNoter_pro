import urllib.request
import os

screens = {
    "home.html": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzAwMDY1NTVmMmU0ZTI4MzEwMzMyZjg5MDQ3MTBmM2FjEgsSBxDYh_eGqQQYAZIBJAoKcHJvamVjdF9pZBIWQhQxNjI2NzE2NTI5ODQwNzM5NjEwMA&filename=&opi=89354086",
    "login.html": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzAwMDY1NTVmMmVhMTg2MWEwMWE2MGIwZmZkMjkwZjAyEgsSBxDYh_eGqQQYAZIBJAoKcHJvamVjdF9pZBIWQhQxNjI2NzE2NTI5ODQwNzM5NjEwMA&filename=&opi=89354086",
    "signup.html": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzAwMDY1NTVmMmYwY2FhODAwNTc2MDFkYTYyMGZkMzRkEgsSBxDYh_eGqQQYAZIBJAoKcHJvamVjdF9pZBIWQhQxNjI2NzE2NTI5ODQwNzM5NjEwMA&filename=&opi=89354086",
    "setup_guide.html": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzAwMDY1NTVlZTkwMDA2OTUwNTc2MDE3OWE3MWIxZWE2EgsSBxDYh_eGqQQYAZIBJAoKcHJvamVjdF9pZBIWQhQxNjI2NzE2NTI5ODQwNzM5NjEwMA&filename=&opi=89354086",
    "how_it_works.html": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzAwMDY1NTVmMmYxN2NlNDgwNTc2MDFkYTYyMGZkMzRkEgsSBxDYh_eGqQQYAZIBJAoKcHJvamVjdF9pZBIWQhQxNjI2NzE2NTI5ODQwNzM5NjEwMA&filename=&opi=89354086",
    "about.html": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzVhNTIzOWJlNmIxYjQxODc5ODRkMjVjOGY0NzdmMDhiEgsSBxDYh_eGqQQYAZIBJAoKcHJvamVjdF9pZBIWQhQxNjI2NzE2NTI5ODQwNzM5NjEwMA&filename=&opi=89354086",
    "404.html": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzAwMDY1NTVmZTdkOGQxZGQwMzkyZDFlYzZmMWM1M2EzEgsSBxDYh_eGqQQYAZIBJAoKcHJvamVjdF9pZBIWQhQxNjI2NzE2NTI5ODQwNzM5NjEwMA&filename=&opi=89354086"
}

output_dir = "reference_screens"
os.makedirs(output_dir, exist_ok=True)

print("Starting download of Stitch screens...")
for name, url in screens.items():
    path = os.path.join(output_dir, name)
    print(f"Downloading {name} from {url[:80]}...")
    try:
        urllib.request.urlretrieve(url, path)
        print(f"Saved to {path}")
    except Exception as e:
        print(f"Failed to download {name}: {e}")

print("All downloads finished.")

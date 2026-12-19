import glob,shutil
out='\n'.join(open(f).read() for f in sorted(glob.glob('src/*')))
open('index.html','w').write(out)
print('gebaut',len(out))

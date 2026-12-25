from pathlib import Path
import zipfile
from PIL import Image,ImageDraw,ImageFont
root=Path(__file__).parent
app=root/'app'
with zipfile.ZipFile(root/'ABI-Chrome.zip','w',zipfile.ZIP_DEFLATED) as z:
 for n in (16,48,128,192,512):
  im=Image.new('RGB',(512,512),'#14243e')
  d=ImageDraw.Draw(im)
  font=ImageFont.truetype('DejaVuSerif.ttf',272)
  d.text((245,228),'TA',font=font,anchor='mm',fill='white')
  d.line([(72,407),(183,380),(284,414),(439,351)],fill='#76e3f6',width=22)
  im.resize((n,n),Image.Resampling.LANCZOS).save(app/f'{n}.png')
  if n!=512:z.write(app/f'{n}.png',f'{n}.png')
 for name in ['score.js','style.css','app.js']:z.write(app/name,name)
 z.writestr('index.html',(app/'index.html').read_text().replace('<link rel="manifest" href="app.webmanifest">',''))
 z.write(root/'manifest.json','manifest.json')

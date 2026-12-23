import fs from 'node:fs';
import * as ResEdit from 'resedit';

const [, , exePath, icoPath] = process.argv;
if (!exePath || !icoPath) {
  console.error('usage: node set-exe.mjs <exe> <ico>');
  process.exit(1);
}

const exe = ResEdit.NtExecutable.from(fs.readFileSync(exePath), { ignoreCert: true });
const res = ResEdit.NtExecutableResource.from(exe);

const icoFile = ResEdit.Data.IconFile.from(fs.readFileSync(icoPath));
ResEdit.Resource.IconGroupEntry.replaceIconsForResource(
  res.entries,
  1,
  1033,
  icoFile.icons.map((i) => i.data)
);

const versionInfos = ResEdit.Resource.VersionInfo.fromEntries(res.entries);
if (!versionInfos.length) {
  throw new Error('no version resource found in exe');
}
const vi = versionInfos[0];
vi.setFileVersion(1, 1, 1, 0, 1033);
vi.setProductVersion(1, 1, 1, 0, 1033);
vi.setStringValues(
  { lang: 1033, codepage: 1200 },
  {
    ProductName: 'برمجني وفرجني',
    FileDescription: 'برمجني وفرجني - تعلم البرمجة بالعامية المصرية',
    CompanyName: 'عمر رامي',
    LegalCopyright: '© عمر رامي',
    OriginalFilename: 'Barmegny.exe',
    InternalName: 'Barmegny',
    FileVersion: '1.1.1',
    ProductVersion: '1.1.1'
  }
);
vi.outputToResourceEntries(res.entries);
res.outputResource(exe);

fs.writeFileSync(exePath, Buffer.from(exe.generate()));
console.log('exe patched: icon + version info');

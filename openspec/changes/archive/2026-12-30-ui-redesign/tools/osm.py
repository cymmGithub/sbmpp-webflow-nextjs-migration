import urllib.request, urllib.parse, sys, json
q = sys.argv[2]
r = urllib.request.Request('https://overpass-api.de/api/interpreter', data=urllib.parse.urlencode({'data': q}).encode(), headers={'User-Agent': 'map-drawing-script/1.0', 'Accept': '*/*'})
d = urllib.request.urlopen(r, timeout=100).read(); open(sys.argv[1], 'wb').write(d)
j = json.loads(d); print(len(d) // 1024, 'KB', len(j['elements']), 'elementów')

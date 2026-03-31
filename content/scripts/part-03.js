      const camera = new THREE.PerspectiveCamera(45, w / h, 1, 2000);
      camera.position.z = 620;
      const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
      renderer.setSize(w, h);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setClearColor(0x060A12, 0);
      function readGlobeVar(name, fallback) {
        const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
        return value || fallback;
      }
      function getGlobeTheme() {
        return {
          sphere: readGlobeVar('--globe-sphere-color', '#0C1628'),
          emissive: readGlobeVar('--globe-sphere-emissive', '#050B14'),
          wire: readGlobeVar('--globe-wire-color', '#1A3060'),
          atmosphere: readGlobeVar('--globe-atmosphere-color', '#1A4080'),
          geo: readGlobeVar('--globe-geo-color', '#1E4A8A'),
          connection: readGlobeVar('--globe-connection-color', '#8B1A2E'),
          connectionHighlight: readGlobeVar('--globe-connection-highlight', '#C9A84C'),
          dot: readGlobeVar('--globe-dot-color', '#C4243F'),
          dotHighlight: readGlobeVar('--globe-dot-highlight', '#C9A84C'),
          hq: readGlobeVar('--globe-hq-color', '#C9A84C'),
          stars: readGlobeVar('--globe-star-color', '#FFFFFF')
        };
      }
      let globeTheme = getGlobeTheme();
      const worldGroup = new THREE.Group();
      scene.add(worldGroup);
      const globeGeo = new THREE.SphereGeometry(200, 64, 64);
      const globeMat = new THREE.MeshPhongMaterial({
        color: globeTheme.sphere, emissive: globeTheme.emissive, specular: 0x111111, shininess: 5
      });
      const globeMesh = new THREE.Mesh(globeGeo, globeMat);
      worldGroup.add(globeMesh);
      const wireMat = new THREE.MeshBasicMaterial({ color: globeTheme.wire, wireframe: true, transparent: true, opacity: 0.15 });
      worldGroup.add(new THREE.Mesh(new THREE.SphereGeometry(201, 36, 36), wireMat));
      const atmosMat = new THREE.MeshBasicMaterial({ color: globeTheme.atmosphere, transparent: true, opacity: 0.08, side: THREE.BackSide });
      scene.add(new THREE.Mesh(new THREE.SphereGeometry(206, 64, 64), atmosMat));
      const starsGeo = new THREE.BufferGeometry();
      const starPos = new Float32Array(2000 * 3);
      for (let i = 0; i < 2000 * 3; i++) starPos[i] = (Math.random() - 0.5) * 1600;
      starsGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
      const starsMat = new THREE.PointsMaterial({ color: globeTheme.stars, size: 1.2, transparent: true, opacity: 0.8 });
      scene.add(new THREE.Points(starsGeo, starsMat));
      scene.add(new THREE.AmbientLight(0x444466, 0.8));
      const dirLight = new THREE.DirectionalLight(0xffffff, 0.6);
      dirLight.position.set(5, 3, 5);
      scene.add(dirLight);
      function latLngToVec3(lat, lng, r) {
        const phi = (90 - lat) * Math.PI / 180;
        const theta = (lng + 180) * Math.PI / 180;
        return new THREE.Vector3(
          -r * Math.sin(phi) * Math.cos(theta),
          r * Math.cos(phi),
          r * Math.sin(phi) * Math.sin(theta)
        );
      }
      const geojsonUrl = 'https://raw.githubusercontent.com/johan/world.geo.json/master/countries.geo.json';
      const geoLineMat = new THREE.LineBasicMaterial({ color: globeTheme.geo, transparent: true, opacity: 0.6 });
      fetch(geojsonUrl)
        .then(r => r.json())
        .then(data => {
          data.features.forEach(feature => {
            if (!feature.geometry) return;
            const coords = feature.geometry.coordinates;
            const type = feature.geometry.type;
            function drawPoly(polyCoords) {
              const points = [];
              polyCoords.forEach(c => points.push(latLngToVec3(c[1], c[0], 200.2)));
              const geo = new THREE.BufferGeometry().setFromPoints(points);
              worldGroup.add(new THREE.Line(geo, geoLineMat));
            }
            if (type === 'Polygon') drawPoly(coords[0]);
            else if (type === 'MultiPolygon') coords.forEach(poly => drawPoly(poly[0]));
          });
        })
        .catch(e => console.log('Globe geographic borders failed to load: ', e));
      const tashkentPos = latLngToVec3(41.30, 69.24, 201.5);

      const dotMeshes = [];
      const connectionLines = [];
      const labelsLayer = document.getElementById('globeLabelsLayer');
      Object.entries(countryData).forEach(([code, country], i) => {
        const pos = latLngToVec3(country.lat, country.lng, 201.5);
        const isFeat = country.type === 'A';
        const dot = new THREE.Mesh(
          new THREE.SphereGeometry(isFeat ? 5 : 3, 16, 16),
          new THREE.MeshBasicMaterial({ color: globeTheme.dot, transparent: !isFeat, opacity: isFeat ? 1 : 0.5 })
        );
        dot.position.copy(pos);
        dot.userData = { code: code, randomOffset: Math.random() * Math.PI * 2, type: country.type, country: country };
        worldGroup.add(dot);
        dotMeshes.push(dot);
        const label = document.createElement('div');
        label.className = 'country-label' + (isFeat ? '' : ' type-b');
        label.innerHTML = `${country.flag} ${country.name}`;
        labelsLayer.appendChild(label);
        dot.userData.labelEl = label;
        const mid = new THREE.Vector3().addVectors(tashkentPos, pos).multiplyScalar(0.5);
        mid.normalize().multiplyScalar(200 * 1.4);
        const curve = new THREE.CatmullRomCurve3([tashkentPos, mid, pos]);
        const lineGeo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(40));
        const lineMat = new THREE.LineBasicMaterial({ color: globeTheme.connection, transparent: true, opacity: 0 });
        const line = new THREE.Line(lineGeo, lineMat);
        line.userData = { targetOpacity: isFeat ? 0.3 : 0.15, code: code };
        worldGroup.add(line);
        connectionLines.push(line);
      });
      connectionLines.forEach((line, i) => {
        setTimeout(() => {
          const step = () => {
            if (line.material.opacity < line.userData.targetOpacity) {
              line.material.opacity += 0.015;
              requestAnimationFrame(step);
            }
          };
          step();
        }, 500 + i * 120);
      });
      const raycaster = new THREE.Raycaster();
      const mouse = new THREE.Vector2();
      let isDragging = false;
      let autoRotate = true;
      let rotVelX = 0, rotVelY = 0;
      let prevMouseX = 0, prevMouseY = 0;
      let hoveredDot = null;
      let selectedDot = null;

      function applyGlobeTheme() {
        globeTheme = getGlobeTheme();
        globeMat.color.set(globeTheme.sphere);
        globeMat.emissive.set(globeTheme.emissive);
        wireMat.color.set(globeTheme.wire);
        atmosMat.color.set(globeTheme.atmosphere);
        geoLineMat.color.set(globeTheme.geo);
        starsMat.color.set(globeTheme.stars);
        connectionLines.forEach(line => {
          const activeCode = selectedDot ? selectedDot.userData.code : hoveredDot ? hoveredDot.userData.code : null;
          line.material.color.set(activeCode && line.userData.code === activeCode ? globeTheme.connectionHighlight : globeTheme.connection);
        });
      }
      const globeThemeObserver = new MutationObserver(() => {
        applyGlobeTheme();
      });
      globeThemeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
      applyGlobeTheme();
      function setGlobeCursor(e) {
        const rect = canvas.getBoundingClientRect();
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        mouse.x = ((clientX - rect.left) / rect.width) * 2 - 1;
        mouse.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      }
      const wrapper = document.getElementById('globeViewport');
      wrapper.addEventListener('mouseenter', () => canvas.style.pointerEvents = 'all');
      wrapper.addEventListener('mouseleave', () => {
        isDragging = false;
        canvas.style.pointerEvents = 'none';
      });
      canvas.style.pointerEvents = 'none';
      canvas.addEventListener('mousemove', (e) => {
        if (isDragging) {
          const dx = e.clientX - prevMouseX;
          const dy = e.clientY - prevMouseY;
          rotVelY = dx * 0.005;
          rotVelX = dy * 0.005;
          prevMouseX = e.clientX;
          prevMouseY = e.clientY;
          autoRotate = false;
          return;
        }
        setGlobeCursor(e);
        raycaster.setFromCamera(mouse, camera);
        const intersects = raycaster.intersectObjects(dotMeshes);
        if (intersects.length > 0) {
          const dot = intersects[0].object;
          const uData = dot.userData;
          if (dot !== hoveredDot) {
            if (hoveredDot) {
              hoveredDot.userData.labelEl.classList.remove('country-tooltip-label');
              hoveredDot.userData.labelEl.innerHTML = `${hoveredDot.userData.country.flag} ${hoveredDot.userData.country.name}`;
            }
            hoveredDot = dot;
            canvas.style.cursor = 'pointer';
            if (uData.type === 'B') {
              uData.labelEl.classList.add('country-tooltip-label');
              uData.labelEl.innerHTML = uData.country.tooltip;
            }
            connectionLines.forEach(l => {
              if (l.userData.code === dot.userData.code) {
                l.material.color.set(globeTheme.connectionHighlight);
                l.material.opacity = 0.7;
              }
            });
          }
        } else {
          if (hoveredDot && hoveredDot !== selectedDot) {
            hoveredDot.userData.labelEl.classList.remove('country-tooltip-label');
            hoveredDot.userData.labelEl.innerHTML = `${hoveredDot.userData.country.flag} ${hoveredDot.userData.country.name}`;
            connectionLines.forEach(l => {
              if (l.userData.code === hoveredDot.userData.code && l.userData.code !== activeCountryCode) {
                l.material.color.set(globeTheme.connection);
                l.material.opacity = hoveredDot.userData.type === 'A' ? 0.3 : 0.15;
              }
            });
          }
          hoveredDot = null;
          canvas.style.cursor = 'grab';
        }
      });
      canvas.addEventListener('mousedown', (e) => {
        isDragging = true;
        prevMouseX = e.clientX;
        prevMouseY = e.clientY;
        canvas.style.cursor = 'grabbing';
      });

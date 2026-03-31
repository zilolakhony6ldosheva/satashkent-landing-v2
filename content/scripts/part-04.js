      window.addEventListener('mouseup', () => { isDragging = false; });
      let touchPrevX = 0, touchPrevY = 0;
      canvas.addEventListener('touchstart', (e) => {
        isDragging = true;
        touchPrevX = e.touches[0].clientX;
        touchPrevY = e.touches[0].clientY;
      }, { passive: true });
      canvas.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        const dx = e.touches[0].clientX - touchPrevX;
        const dy = e.touches[0].clientY - touchPrevY;
        rotVelY = dx * 0.006;
        rotVelX = dy * 0.006;
        touchPrevX = e.touches[0].clientX;
        touchPrevY = e.touches[0].clientY;
        autoRotate = false;
      }, { passive: true });
      canvas.addEventListener('touchend', () => { isDragging = false; });
      canvas.addEventListener('click', (e) => {
        setGlobeCursor(e);
        raycaster.setFromCamera(mouse, camera);
        const intersects = raycaster.intersectObjects(dotMeshes);
        if (selectedDot) {
          connectionLines.forEach(l => {
            if (l.userData.code === selectedDot.userData.code) {
              l.material.color.set(globeTheme.connection);
              l.material.opacity = 0.3;
            }
          });
        }
        if (intersects.length > 0 && intersects[0].object.userData.type === 'A') {
          selectedDot = intersects[0].object;
          showStudentCard(selectedDot.userData.code, 0);
          autoRotate = false;
          connectionLines.forEach(l => {
            if (l.userData.code === selectedDot.userData.code) {
              l.material.color.set(globeTheme.connectionHighlight);
              l.material.opacity = 1.0;
            }
          });
        } else {
          selectedDot = null;
          autoRotate = true;
        }
      });
      worldGroup.rotation.y = -Math.PI / 2 - (69.24 * Math.PI / 180);
      function animate() {
        requestAnimationFrame(animate);
        const time = Date.now() / 1000;
        if (typeof targetRotX !== 'undefined' && targetRotX !== null && targetRotY !== null) {
          while (worldGroup.rotation.y - targetRotY > Math.PI) targetRotY += Math.PI * 2;
          while (worldGroup.rotation.y - targetRotY < -Math.PI) targetRotY -= Math.PI * 2;
          worldGroup.rotation.y += (targetRotY - worldGroup.rotation.y) * 0.05;
          worldGroup.rotation.x += (targetRotX - worldGroup.rotation.x) * 0.05;
          if (Math.abs(targetRotY - worldGroup.rotation.y) < 0.001) {
            targetRotX = null; targetRotY = null;
          }
        } else if (autoRotate) {
          worldGroup.rotation.y += 0.0008;
        } else if (!isDragging) {
          worldGroup.rotation.y += rotVelY;
          worldGroup.rotation.x += rotVelX;
          rotVelY *= 0.88;
          rotVelX *= 0.88;
          worldGroup.rotation.x = Math.max(-1.3, Math.min(1.3, worldGroup.rotation.x));
        } else {
          worldGroup.rotation.y += rotVelY;
          worldGroup.rotation.x += rotVelX;
          worldGroup.rotation.x = Math.max(-1.3, Math.min(1.3, worldGroup.rotation.x));
        }
        const tempV = new THREE.Vector3();
        const fw = new THREE.Vector3();
        dotMeshes.forEach(dot => {
          const uData = dot.userData;
          const isSelected = dot === selectedDot;
          const isHovered = dot === hoveredDot;
          const isFeat = uData.type === 'A';
          if (isSelected && isFeat) {
            dot.scale.setScalar(2.8);
            dot.material.color.set(globeTheme.dotHighlight);
          } else if (isHovered) {
            dot.scale.setScalar(2.2);
            dot.material.color.set(globeTheme.dotHighlight);
          } else {
            const pulse = 1.0 + (isFeat ? 0.8 : 0) * Math.sin(time * (Math.PI * 2 / 2.2) + uData.randomOffset);
            dot.scale.setScalar(pulse);
            dot.material.color.set(globeTheme.dot);
          }
          tempV.copy(dot.position);
          tempV.applyMatrix4(worldGroup.matrixWorld);
          if (tempV.z > 0 || true) {
            fw.copy(tempV).sub(camera.position).normalize();
            const norm = dot.position.clone().normalize().applyQuaternion(worldGroup.quaternion);
            const dotP = norm.dot(fw);
            if (dotP < 0) {
              tempV.project(camera);
              const x = (tempV.x * .5 + .5) * viewport.clientWidth;
              const y = (tempV.y * -.5 + .5) * viewport.clientHeight;
              uData.labelEl.style.transform = `translate(${x}px, ${y}px) translate(18px, -50%)`;
              if (dotP < -0.2) uData.labelEl.style.opacity = '1';
              else uData.labelEl.style.opacity = (Math.abs(dotP) * 5).toString();
            } else {
              uData.labelEl.style.opacity = '0';
            }
          }
        });
        renderer.render(scene, camera);
      }
      animate();
      window.addEventListener('resize', () => {
        const nw = viewport.clientWidth;
        const nh = viewport.clientHeight;
        camera.aspect = nw / nh;
        camera.updateProjectionMatrix();
        renderer.setSize(nw, nh);
      });
      setTimeout(() => {
        if (typeof selectCountryFromPill === 'function') {
          selectCountryFromPill('US');
        }
      }, 1500);
    })();

    function openPDF(url, name) {
      document.getElementById('modalTitle').textContent = name + "'s SAT Score Preview";
      document.getElementById('pdfFrame').src = url;
      document.getElementById('pdfModal').classList.add('active');
      document.body.style.overflow = 'hidden';
    }
    function closePDF() {
      document.getElementById('pdfModal').classList.remove('active');
      setTimeout(() => {
        document.getElementById('pdfFrame').src = '';
      }, 300);
      document.body.style.overflow = '';
    }
    const pdfModal = document.getElementById('pdfModal');
    if (pdfModal) {
      pdfModal.addEventListener('click', function (e) {
        if (e.target === this) closePDF();
      });
    }
